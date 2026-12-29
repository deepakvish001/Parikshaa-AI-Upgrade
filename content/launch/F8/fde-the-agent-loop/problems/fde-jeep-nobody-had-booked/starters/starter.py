import json


def last_word(parts, trace):
    # TODO: what did the tools really do?
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(last_word(case["parts"], case["trace"])))


main()
