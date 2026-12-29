import json


class Gate:
    INDIA = 19800

    def __init__(self, per_minute, per_day):
        self.per_minute, self.per_day = per_minute, per_day
        self.minute = self.day = None
        self.in_minute = self.in_day = 0

    def ask(self, now, n):
        here = now + self.INDIA
        if here // 86400 != self.day:
            self.day, self.in_day = here // 86400, 0
        if here // 60 != self.minute:
            self.minute, self.in_minute = here // 60, 0
        if self.in_day + n > self.per_day:
            return {"go": False, "full": "day", "wait": 86400 - here % 86400}
        if self.in_minute + n > self.per_minute:
            return {"go": False, "full": "minute", "wait": 60 - here % 60}
        self.in_day += n
        self.in_minute += n
        return {"go": True}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        gate = Gate(case["per_minute"], case["per_day"])
        print(json.dumps([gate.ask(now, n) for now, n in case["asks"]], sort_keys=True))


main()
