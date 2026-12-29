import json


class Box:
    """The box in the truck: it notes what it is asked for."""

    def __init__(self):
        self.asked, self.time = [], 0

    def ask(self, numbers):
        self.asked.append([self.time, list(numbers)])


class InOrder:
    def __init__(self, box, wait, give_up):
        self.box, self.wait, self.give_up = box, wait, give_up
    ~ def take(self, at, n):
        # TODO: ignore it, or hold it and show what can be shown
        return [n]
    ~ def tick(self, at):
        # TODO: skip, ask, show
        return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        box = Box()
        line = InOrder(box, case["wait"], case["give_up"])
        shown = []
        for event in case["events"]:
            box.time = event[0]
            now = line.take(*event) if len(event) == 2 else line.tick(event[0])
            if now:
                shown.append([event[0], now])
        print(json.dumps({"asked": box.asked, "shown": shown}, sort_keys=True))


main()
