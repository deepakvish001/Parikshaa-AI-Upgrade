import sys
import itertools


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    best = -1
    rows = [data[1 + 5 * i: 6 + 5 * i] for i in range(n)]
    options = [[(a, a + d, p), (b, b + d, q)] for d, a, p, b, q in rows]
    for pick in itertools.product(*options):
        times = sorted(pick)
        if all(times[i][1] <= times[i + 1][0] for i in range(n - 1)):
            worst = max(w[2] for w in pick)
            if best < 0 or worst < best:
                best = worst
    print(best)


main()
