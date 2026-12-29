import json


def pause_after(reply):
    # TODO: how many seconds until the next call?
    return 0


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps([pause_after(reply) for reply in case["replies"]]))


main()
