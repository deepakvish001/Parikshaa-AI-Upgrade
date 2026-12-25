import sys


def solve():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        b, r = int(next(data)), int(next(data))
        booked = [(next(data), int(next(data)), next(data)) for _ in range(b)]
        receipts = [(next(data), int(next(data))) for _ in range(r)]
        keys = [(o, n) for o, n, _ in booked]
        pending = [row for row in booked if (row[0], row[1]) not in receipts]
        strays = []
        for pair in receipts:
            if pair not in keys and pair not in strays:
                strays.append(pair)
        strays.sort()
        print(len(pending))
        for row in pending:
            print(*row)
        print(len(strays))
        for row in strays:
            print(*row)


solve()
