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
        self.next, self.top = 1, 0
        self.held, self.skipped = set(), set()
        self.since, self.asked = {}, {}

    def take(self, at, n):
        if n in self.skipped:
            self.skipped.discard(n)
            return [n]
        if n < self.next or n in self.held:
            return []
        self.held.add(n)
        self.since.pop(n, None)
        self.asked.pop(n, None)
        for k in range(self.top + 1, n):
            self.since[k] = at
        self.top = max(self.top, n)
        return self.show()

    def tick(self, at):
        for k in [k for k, when in self.asked.items() if at - when >= self.give_up]:
            del self.asked[k]
            self.skipped.add(k)
        numbers = [k for k, when in self.since.items() if at - when >= self.wait]
        if numbers:
            numbers.sort()
            self.box.ask(numbers)
            for k in numbers:
                del self.since[k]
                self.asked[k] = at
        return self.show()

    def show(self):
        out = []
        while self.next in self.held or self.next in self.skipped:
            if self.next in self.held:
                out.append(self.next)
            self.next += 1
        return out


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
