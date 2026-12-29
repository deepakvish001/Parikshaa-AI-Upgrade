import json


def handover(goal, question, trace, now, room):
    # TODO: what must Meena read first?
    return ["WANTS " + goal, "ASK " + question]


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(handover(c["goal"], c["question"], c["trace"], c["now"], c["room"]), sort_keys=True))


main()
