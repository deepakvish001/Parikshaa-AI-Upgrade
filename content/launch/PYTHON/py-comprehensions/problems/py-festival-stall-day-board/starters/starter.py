import sys


def day_board(stalls):
    # TODO: your code here
    return (0, "NONE", "NONE")


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        stalls = []
        for _ in range(int(next(data))):
            name = next(data)
            coupons = int(next(data))
            stalls.append((name, coupons, int(next(data))))
        copy = list(stalls)
        first = day_board(stalls)
        board = day_board(stalls)
        if stalls != copy or first != board:
            print("list was changed")
            continue
        print(*board)


main()
