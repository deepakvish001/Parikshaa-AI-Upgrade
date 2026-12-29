import sys
import json
from datetime import date, timedelta


def add_days(day, n):
    return (date.fromisoformat(day) + timedelta(days=n)).isoformat()


class PowerGone(Exception):
    pass


class Night:
    """One night's electricity: `power` calls work, the next one does not."""

    def __init__(self, power):
        self.power, self.calls = power, 0

    def use(self):
        self.calls += 1
        if self.calls > 5000:
            sys.exit("more than 5000 calls in one night: does your loop end?")
        if self.power is not None and self.calls > self.power:
            raise PowerGone()


class Board:
    def __init__(self, readings, asked):
        self.readings, self.asked, self.night = readings, asked, None

    def fetch(self, a, b):
        self.night.use()
        self.asked.append([a, b])
        return [[day, kwh] for day, kwh in sorted(self.readings.items()) if a <= day <= b]


class Store:
    def __init__(self):
        self.table, self.text, self.night = {}, None, None

    def write(self, readings):
        self.night.use()
        self.table.update({day: kwh for day, kwh in readings})

    def save(self, text):
        self.night.use()
        self.text = str(text)

    def saved(self):
        return self.text


def fill(first, last, days, board, store):
    done = int(store.saved() or 0)
    day = add_days(first, done * days)
    while day <= last:
        end = min(add_days(day, days - 1), last)
        readings = board.fetch(day, end)
        store.write(readings)
        day = add_days(end, 1)
        done += 1
        store.save(done)


class Probe:
    """Notes where the next night would begin, and goes no further."""

    def __init__(self):
        self.begin = None

    def fetch(self, a, b):
        self.begin = a
        raise PowerGone()


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        asked = []
        board, store = Board(case["readings"], asked), Store()
        for night in case["nights"]:
            board.night = store.night = Night(night["power"])
            try:
                fill(case["first"], case["last"], night["days"], board, store)
            except PowerGone:
                pass
        probe = Probe()
        store.night = Night(0)
        try:
            fill(case["first"], case["last"], case["nights"][-1]["days"], probe, store)
        except PowerGone:
            pass
        begin = probe.begin or add_days(case["last"], 1)
        missing = [d for d, kwh in sorted(case["readings"].items()) if d < begin and store.table.get(d) != kwh]
        print(json.dumps({"asked": asked, "missing": missing}, sort_keys=True))


main()
