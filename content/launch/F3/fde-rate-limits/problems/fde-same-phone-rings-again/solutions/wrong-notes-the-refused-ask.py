import json


class CallGate:
    def __init__(self, most, span):
        self.most, self.span = most, span
        self.calls = {}

    def ask(self, phone, now):
        recent = [x for x in self.calls.get(phone, []) if now - x < self.span]
        self.calls[phone] = recent
        if len(recent) < self.most:
            recent.append(now)
            return 0
        recent.append(now)
        return recent[-1 - self.most] + self.span - now

    def dropped(self, phone, at):
        calls = self.calls.get(phone, [])
        if at in calls:
            calls.remove(at)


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
