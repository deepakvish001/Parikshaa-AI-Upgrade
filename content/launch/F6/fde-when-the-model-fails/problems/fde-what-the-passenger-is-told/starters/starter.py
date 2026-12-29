import json


def honest_note(events, now):
    # TODO: a line about the answer, then one line for each action
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(honest_note(case["events"], case["now"])))


main()
