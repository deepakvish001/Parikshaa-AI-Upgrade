import json


class ToolGate:
    def __init__(self, catalog):
        pass  # TODO
    def change(self, hotel, on, off):
        pass  # TODO
    def offer(self, hotel, rights):
        return []  # TODO
    def call(self, hotel, rights, name):
        return "not_available"  # TODO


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
