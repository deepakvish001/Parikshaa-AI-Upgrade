import sys
import json


class Source:
    """The storage's side: one row for each lot, with its last change."""

    def __init__(self):
        self.table, self.asked = {}, 0

    def changed_from(self, minute):
        self.asked += 1
        if self.asked > 1000:
            sys.exit("more than 1000 calls in one run: does your loop end?")
        return [dict(row) for row in self.table.values() if row["changed_at"] >= minute]


def new_changes(source, state):
    before = set(state["sent"])
    rows = [r for r in source.changed_from(state["at"]) if r["changed_at"] > state["at"] or r["lot"] not in before]
    if not rows:
        return [], state
    at = max(r["changed_at"] for r in rows)
    sent = [r["lot"] for r in rows if r["changed_at"] == at]
    if at == state["at"]:
        sent += state["sent"]
    return rows, {"at": at, "sent": sent}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        source, state, out = Source(), {"at": "", "sent": []}, []
        for changes in case["runs"]:
            for c in changes:
                source.table[c["lot"]] = c
            source.asked = 0
            rows, state = new_changes(source, state)
            state = json.loads(json.dumps(state))
            state["sent"].sort()
            out.append({"sent": sorted([r["lot"], r["changed_at"], r["bags"]] for r in rows), "state": dict(state)})
        print(json.dumps(out, sort_keys=True))


main()
