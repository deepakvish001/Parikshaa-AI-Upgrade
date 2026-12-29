import json


def shift_board(messages):
    # TODO: which messages count, and what is on the board at the end?
    return {"board": {}, "ignored": 0}


def main():
    for _ in range(int(input())):
        print(json.dumps(shift_board(json.loads(input())["messages"]), sort_keys=True))


main()
