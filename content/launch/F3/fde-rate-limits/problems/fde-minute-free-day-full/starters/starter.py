import json


class Gate:
    # TODO: count the texts of this minute and of this day
    def __init__(self, per_minute, per_day):
        pass
    def ask(self, now, n):
        return {"go": True}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        gate = Gate(case["per_minute"], case["per_day"])
        print(json.dumps([gate.ask(now, n) for now, n in case["asks"]], sort_keys=True))


main()
