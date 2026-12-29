import json


class CallGate:
    # TODO: remember the recent calls of every phone
    def __init__(self, most, span):
        pass
    def ask(self, phone, now):
        return 0
    def dropped(self, phone, at):
        pass


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        gate, out = CallGate(case["most"], case["span"]), []
        for e in case["events"]:
            if "dropped" in e:
                gate.dropped(e["phone"], e["dropped"])
            else:
                out.append(gate.ask(e["phone"], e["at"]))
        print(json.dumps(out))


main()
