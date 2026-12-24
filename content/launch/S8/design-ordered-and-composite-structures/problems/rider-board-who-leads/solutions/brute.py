import sys


def main():
    data = iter(sys.stdin.read().split())
    board = {}
    for turn in range(int(next(data))):
        op = next(data)
        rider = int(next(data))
        if op == "A":
            total = board.get(rider, (0, 0))[0]
            board[rider] = (total + int(next(data)), turn)
        else:
            board.pop(rider, None)
        leader, best = 0, None
        for r, (total, when) in board.items():
            key = (total, -when)
            if best is None or key > best:
                leader, best = r, key
        print(leader)


main()
