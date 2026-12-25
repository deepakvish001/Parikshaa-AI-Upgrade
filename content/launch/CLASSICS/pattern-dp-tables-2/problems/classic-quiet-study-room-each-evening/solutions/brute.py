import sys
from itertools import product


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    rows = [data[2 + i * m:2 + (i + 1) * m] for i in range(n)]
    best = None
    for rooms in product(range(m), repeat=n):
        if any(rooms[i] == rooms[i - 1] for i in range(1, n)):
            continue
        total = sum(rows[i][rooms[i]] for i in range(n))
        if best is None or total < best:
            best = total
    print(best)


main()
