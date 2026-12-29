import sys
import json


class Desk:
    """The dairy's records: it writes down whatever it is given."""

    def __init__(self, newest, fails):
        self.top, self.fails, self.calls, self.record = dict(newest), set(fails), {}, {}

    def newest(self, truck):
        return self.top.get(truck, 0)

    def apply(self, letter):
        name = letter["truck"]
        ids = self.calls.setdefault(name, [])
        ids.append(letter["id"])
        if len(ids) > 5000:
            sys.exit("more than 5000 calls for one truck: does your loop end?")
        if letter["id"] in self.fails:
            return False
        row = self.record.setdefault(name, {"target": None, "opened": 0})
        if letter["kind"] == "target":
            row["target"], self.top[name] = letter["value"], letter["n"]
        else:
            row["opened"] += letter["value"]
        return True


def replay(letters, desk):
    left, blocked = [], set()
    for letter in sorted(letters, key=lambda x: x["n"]):
        truck = letter["truck"]
        if truck in blocked:
            left.append(letter)
        elif letter["kind"] == "target" and letter["n"] <= desk.newest(truck):
            continue
        elif not desk.apply(letter):
            left.append({**letter, "tries": letter["tries"] + 1})
            blocked.add(truck)
    return left


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        desk = Desk(case["newest"], case["fails"])
        left = sorted(replay(case["letters"], desk), key=lambda x: x["id"])
        print(json.dumps({"calls": desk.calls, "record": desk.record, "left": left}, sort_keys=True))


main()
