import itertools
import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, m = data[0], data[1], data[2]
    rules = [data[3 + 5 * i:8 + 5 * i] for i in range(m)]
    for levels in itertools.product(range(1, k + 1), repeat=n):
        for t, a, b, x, y in rules:
            p, q = levels[a - 1], levels[b - 1]
            ok = p + q <= x if t == 1 else p + q >= x if t == 2 else p - q <= x if t == 3 else p >= x or q <= y
            if not ok:
                break
        else:
            print(*levels)
            return
    print("NO")


main()
