import json


def board(messages):
    # TODO: keep the newest message of every truck, and count the late ones
    return {}


def main():
    for _ in range(int(input())):
        print(json.dumps(board(json.loads(input())["messages"]), sort_keys=True))


main()
