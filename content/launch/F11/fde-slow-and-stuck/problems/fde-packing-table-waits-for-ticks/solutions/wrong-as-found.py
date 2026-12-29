import heapq
import json


class Stop(Exception):
    """The limit was passed."""


class Sheet:
    """The family's sheet on their server; it counts the reads."""

    def __init__(self, guests):
        self.guests, self.count, self.reads = guests, len(guests), 0

    def row(self, i):
        self.reads += 1
        if self.reads > self.count:
            raise Stop(f"more than {self.count} reads")
        return {"name": self.guests[i][0], "town": self.guests[i][1]}


def same(a, b):
    """Are these the same name and town? This helper is right."""
    return a["name"].casefold() == b["name"].casefold() and a["town"].casefold() == b["town"].casefold()


def key(guest):
    return guest["name"].casefold(), guest["town"].casefold()


def tick_off(sheet, events):
    ticked, rows = set(), []
    for event in events:
        if "out" in event:
            ticked.remove(event["out"])
            continue
        found = None
        for i in range(sheet.count):
            if i not in ticked and same(sheet.row(i), event["in"]):
                found = i
                ticked.add(i)
                break
        rows.append(found)
    return {"rows": rows, "open": [i for i in range(sheet.count) if i not in ticked]}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        events = [{"out": e} if isinstance(e, int) else {"in": {"name": e[0], "town": e[1]}} for e in case["events"]]
        try:
            answer = tick_off(Sheet(case["guests"]), events)
        except Stop as why:
            answer = {"stopped": str(why)}
        print(json.dumps(answer, sort_keys=True))


main()
