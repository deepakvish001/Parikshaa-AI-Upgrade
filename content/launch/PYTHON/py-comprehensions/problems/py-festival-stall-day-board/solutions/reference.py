import sys


def day_board(stalls):
    total = sum(coupons for _, coupons, _ in stalls)
    busy = max(stalls, key=lambda s: (s[1], -s[2]), default=None)
    calm = min(reversed(stalls), key=lambda s: (s[2], -s[1]), default=None)
    return (total, busy[0] if busy else "NONE", calm[0] if calm else "NONE")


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
