import sys
import json


class Source:
    """The storage's side: its lots change while we read."""

    def __init__(self, changes, takes):
        self.changes, self.takes, self.now, self.done, self.table, self.pages = changes, takes, 0, 0, {}, 0

    def clock(self):
        return self.now // 1000

    def page(self, time, lot, limit):
        self.pages += 1
        if self.pages > 5000:
            sys.exit("more than 5000 pages: does your loop end?")
        while self.done < len(self.changes) and self.changes[self.done]["at"] <= self.now:
            c = self.changes[self.done]
            self.table[c["lot"]] = {"lot": c["lot"], "bags": c["bags"], "changed_at": c["at"] // 1000}
            self.done += 1
        self.now += self.takes
        rows = sorted(self.table.values(), key=lambda r: (r["changed_at"], r["lot"]))
        return [dict(r) for r in rows if (r["changed_at"], r["lot"]) > (time, lot)][:limit]


class Portal:
    def __init__(self):
        self.stock, self.got = {}, []

    def put(self, rows):
        for r in rows:
            self.stock[r["lot"]] = r["bags"]
            self.got.append([r["changed_at"], r["lot"], r["bags"]])


def send_run(source, portal, mark, limit):
    start = source.clock()
    time, lot = mark
    while True:
        rows = source.page(time, lot, limit)
        mine = [r for r in rows if r["changed_at"] < start]
        if len(mine) < len(rows):
            return [time, lot]
        if mine:
            portal.put(mine)
            time, lot = mine[-1]["changed_at"], mine[-1]["lot"]
        if len(mine) < limit:
            return [time, lot]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        source, portal, mark, runs = Source(case["changes"], case["takes"]), Portal(), [0, ""], []
        for begin in case["runs"]:
            source.now, portal.got = max(source.now, begin), []
            mark = json.loads(json.dumps(send_run(source, portal, mark, case["limit"])))
            runs.append(sorted(portal.got))
        print(json.dumps({"runs": runs, "portal": portal.stock}, sort_keys=True))


main()
