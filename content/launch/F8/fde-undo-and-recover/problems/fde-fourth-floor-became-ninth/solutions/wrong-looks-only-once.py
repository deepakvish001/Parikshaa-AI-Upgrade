import sys
import json


class Desk:
    """The rental's order system, in which other people save too."""

    def __init__(self, case):
        self.order, self.version = case["order"], case["record"]["version"]
        self.fields, self.edits = dict(case["record"]["fields"]), case["edits"]
        self.gets, self.saves = 0, []

    def get(self, order):
        if order != self.order:
            sys.exit("no such order: " + str(order))
        self.gets += 1
        if self.gets > 100:
            sys.exit("more than 100 gets: does your loop end?")
        answer = {"version": self.version, "fields": dict(self.fields)}
        for e in self.edits:
            if e["after"] == self.gets:
                self.fields.update(e["set"])
                self.version += 1
        return answer

    def save(self, order, version, change):
        self.saves.append(version)
        if order != self.order or version != self.version:
            return False
        self.fields.update(change)
        self.version += 1
        return True


def save_change(desk, order, seen, change):
    for _ in range(3):
        record = desk.get(order)
        fields = record["fields"]
        if all(k in fields and fields[k] == v for k, v in change.items()):
            return {"result": "already", "now": {}}
        now = {k: fields.get(k) for k, v in seen.items() if fields.get(k) != v}
        if now and not desk.saves:
            return {"result": "look again", "now": now}
        if desk.save(order, record["version"], change):
            return {"result": "saved", "now": {}}
    return {"result": "busy", "now": {}}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        desk = Desk(case)
        answer = save_change(desk, case["order"], case["seen"], case["change"])
        print(json.dumps({"answer": answer, "gets": desk.gets, "saves": desk.saves, "fields": desk.fields}, sort_keys=True))


main()
