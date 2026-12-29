import sys
import json
from datetime import datetime, timedelta

START = datetime(2000, 1, 1)


def to_seconds(text):
    """The number of seconds from 1 January 2000 to this time."""
    return int((datetime.fromisoformat(text) - START).total_seconds())


def to_text(seconds):
    return str(START + timedelta(seconds=seconds))


class Store:
    """A store's side: it knows only its own clock."""

    def __init__(self, name, changes, served_at):
        self.name, self.changes, self.served_at, self.asked = name, changes, served_at, []

    def changed_from(self, mark):
        self.asked.append(mark)
        if len(self.asked) > 1000:
            sys.exit("more than 1000 calls in one visit: does your loop end?")
        rows = [dict(c) for c in self.changes if c["changed_at"] <= self.served_at and (mark is None or c["changed_at"] >= mark)]
        return {"rows": rows, "served_at": self.served_at}


def take_from_store(store, marks, our_now):
    answer = store.changed_from(marks.get(store.name))
    theirs = to_seconds(answer["served_at"])
    off = to_seconds(our_now) - theirs
    rows = []
    for r in answer["rows"]:
        changed = to_seconds(r["changed_at"])
        rows.append({
            "lot": r["lot"],
            "bags": r["bags"],
            "changed_at": to_text(changed + off),
            "age_min": (theirs - changed) // 60,
        })
    if answer["rows"]:
        marks[store.name] = max(r["changed_at"] for r in answer["rows"])
    return rows


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        marks, visits = {}, []
        for v in case["visits"]:
            store = Store(v["store"], case["stores"][v["store"]], v["served_at"])
            rows = take_from_store(store, marks, v["our_now"])
            visits.append({"asked": store.asked, "rows": rows})
        print(json.dumps({"visits": visits, "marks": marks}, sort_keys=True))


main()
