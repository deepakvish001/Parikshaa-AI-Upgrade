import sys


def main():
    data = iter(sys.stdin.read().split())
    board = {}
    for turn in range(int(next(data))):
        op = next(data)
        if op in "HL":
            sign = 1 if op == "H" else -1
            best = max(board.items(), key=lambda kv: (sign * kv[1][0], kv[1][1]), default=(0, None))
            print(best[0])
            continue
        dish = int(next(data))
        have = board.get(dish, (0, 0))[0]
        if op == "O":
            board[dish] = (have + 1, turn)
            print(have + 1)
        elif not have:
            print(0)
        elif op == "D":
            del board[dish]
            print(have)
        else:
            if have == 1:
                del board[dish]
            else:
                board[dish] = (have - 1, turn)
            print(have - 1)


main()
