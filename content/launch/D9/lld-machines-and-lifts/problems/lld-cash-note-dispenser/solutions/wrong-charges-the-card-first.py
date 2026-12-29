class Feeder:
    def push(self, value, count):
        raise NotImplementedError

    def present(self):
        raise NotImplementedError

    def pull_back(self):
        raise NotImplementedError


class Cassette:
    def __init__(self, room):
        self._room = room
        self.notes = 0
        self.blocked = False

    def load(self, count):
        taken = min(count, self._room - self.notes)
        self.notes += taken
        self.blocked = False
        return taken


class CashMachine:
    def __init__(self, feeder, room, per_slip, per_day):
        self._feeder, self._room = feeder, room
        self._per_slip, self._per_day = per_slip, per_day
        self._cassettes = {}  # value -> cassette
        self._today = {}  # card -> rupees paid today

    def load(self, value, count):
        if value not in self._cassettes:
            self._cassettes[value] = Cassette(self._room)
        return self._cassettes[value].load(count)

    def withdraw(self, card, amount):
        if amount > self._per_slip:
            return "over-slip"
        if amount > self.left_today(card):
            return "over-day"
        plan = self._plan(amount)
        if plan is None:
            return "no-notes"
        self._today[card] = self._today.get(card, 0) + amount
        if not self._hand_out(plan):
            return "jam"
        for value, count in plan:
            self._cassettes[value].notes -= count
        return "paid"

    def notes_left(self, value):
        return self._cassettes[value].notes if value in self._cassettes else 0

    def total(self):
        return sum(value * c.notes for value, c in self._cassettes.items())

    def left_today(self, card):
        return self._per_day - self._today.get(card, 0)

    def new_day(self):
        self._today.clear()

    def _plan(self, amount):
        """Pairs (value, count), largest value first, or None. Changes nothing."""
        usable = sorted(((v, c.notes) for v, c in self._cassettes.items() if not c.blocked), reverse=True)
        hopeless = set()

        def pay(i, rest):
            if rest == 0:
                return []
            if i == len(usable) or (i, rest) in hopeless:
                return None
            value, notes = usable[i]
            for count in range(min(notes, rest // value), -1, -1):
                others = pay(i + 1, rest - count * value)
                if others is not None:
                    return ([(value, count)] if count else []) + others
            hopeless.add((i, rest))
            return None

        return pay(0, amount)

    def _hand_out(self, plan):
        for value, count in plan:
            if not self._feeder.push(value, count):
                self._cassettes[value].blocked = True
                self._feeder.pull_back()
                return False
        self._feeder.present()
        return True


# ---- The program around your classes. ----
class NotingFeeder(Feeder):
    def __init__(self):
        self.jams = set()
        self.calls = []

    def push(self, value, count):
        good = value not in self.jams
        self.calls.append(f"{value}x{count}" + ("" if good else "!"))
        return good

    def present(self):
        self.calls.append("open")

    def pull_back(self):
        self.calls.append("back")


def main():
    machine = feeder = None
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "new":
            feeder = NotingFeeder()
            machine = CashMachine(feeder, int(a[0]), int(a[1]), int(a[2]))
        elif name == "load":
            print(machine.load(int(a[0]), int(a[1])))
        elif name == "take":
            feeder.calls = []
            word = machine.withdraw(a[0], int(a[1]))
            print(word, *feeder.calls)
        elif name == "jam":
            feeder.jams.add(int(a[0]))
        elif name == "fix":
            feeder.jams.discard(int(a[0]))
        elif name == "notes":
            print(machine.notes_left(int(a[0])))
        elif name == "total":
            print(machine.total())
        elif name == "left":
            print(machine.left_today(a[0]))
        else:
            machine.new_day()


main()
