import json


def fits(entry, name):
    if entry.endswith("*"):
        return name.startswith(entry[:-1])
    return entry == name


class ToolGate:
    def __init__(self, catalog):
        self.needs = {tool["name"]: tool["needs"] for tool in catalog}
        self.lists = {}

    def change(self, hotel, on, off):
        self.lists[hotel] = (on, off)

    def may(self, hotel, rights, name):
        on, off = self.lists.get(hotel, ([], []))
        if name not in self.needs or not any(fits(entry, name) for entry in on):
            return False
        if any(fits(entry, name) for entry in off):
            return False
        return all(right in rights for right in self.needs[name])

    def offer(self, hotel, rights):
        names = sorted(name for name in self.needs if self.may(hotel, rights, name))
        self.lists.setdefault("offered", {}).setdefault(hotel, set()).update(names)
        return names

    def call(self, hotel, rights, name):
        if name in self.lists.get("offered", {}).get(hotel, ()):
            return "run"
        return "run" if self.may(hotel, rights, name) else "not_available"


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        gate, answers = ToolGate(case["catalog"]), []
        for step in case["steps"]:
            answer = getattr(gate, step[0])(*step[1:])
            if step[0] != "change":
                answers.append(answer)
        print(json.dumps(answers))


main()
