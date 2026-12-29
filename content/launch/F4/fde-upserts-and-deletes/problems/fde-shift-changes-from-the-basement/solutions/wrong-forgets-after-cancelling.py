import json


def shift_board(messages):
    highest, board, ignored = {}, {}, 0
    for m in messages:
        shift = m["shift"]
        if m["version"] <= highest.get(shift, 0):
            ignored += 1
            continue
        highest[shift] = m["version"]
        if m.get("cancelled"):
            board.pop(shift, None)
            highest.pop(shift)
        else:
            board[shift] = {"start": m["start"], "worker": m["worker"]}
    return {"board": board, "ignored": ignored}


def main():
    for _ in range(int(input())):
        print(json.dumps(shift_board(json.loads(input())["messages"]), sort_keys=True))


main()
