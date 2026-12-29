import sys
import json


class Source:
    """The store's side: it goes on selling, day and night."""

    def __init__(self, changes, takes):
        self.changes_made, self.takes, self.now, self.last, self.done = changes, takes, 0, {}, 0
        self.asked = {"lots": [], "changes": []}

    def clock(self):
        return self.now // 1000

    def _look(self, call, value):
        self.asked[call].append(value)
        if len(self.asked[call]) > 1000:
            sys.exit("more than 1000 calls in one night: does your loop end?")
        while self.done < len(self.changes_made) and self.changes_made[self.done]["at"] <= self.now:
            self.last[self.changes_made[self.done]["lot"]] = self.changes_made[self.done]
            self.done += 1
        self.now += self.takes
        return [self.last[lot] for lot in sorted(self.last)]

    def lots(self, after, limit):
        rows = [{"lot": c["lot"], "bags": c["bags"]} for c in self._look("lots", after) if c["bags"] is not None and c["lot"] > after]
        return rows[:limit]

    def changes(self, since):
        rows = [c for c in self._look("changes", since) if c["at"] // 1000 >= since]
        return [{"lot": c["lot"], "gone": True} if c["bags"] is None else {"lot": c["lot"], "bags": c["bags"]} for c in rows]


class Portal:
    def __init__(self):
        self.stock = {}

    def put(self, row):
        self.stock[row["lot"]] = row["bags"]

    def remove(self, lot):
        self.stock.pop(lot, None)


def nightly(source, portal, state, pages, limit):
    if state is None:
        state = {"after": "", "since": source.clock(), "copied": False}
    calls = 0
    if not state["copied"]:
        state["since"] = source.clock()
    while not state["copied"]:
        if calls == pages:
            return state
        rows = source.lots(state["after"], limit)
        calls += 1
        for row in rows:
            portal.put(row)
            state["after"] = row["lot"]
        state["copied"] = len(rows) < limit
    now = source.clock()
    for row in source.changes(state["since"]):
        if row.get("gone"):
            portal.remove(row["lot"])
        else:
            portal.put(row)
    state["since"] = now
    return state


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        source, portal, state, out = Source(case["changes"], case["takes"]), Portal(), None, []
        for begin in case["nights"]:
            source.now, source.asked = max(source.now, begin), {"lots": [], "changes": []}
            state = json.loads(json.dumps(nightly(source, portal, state, case["pages"], case["limit"])))
            out.append({**source.asked, "portal": dict(portal.stock)})
        print(json.dumps(out, sort_keys=True))


main()
