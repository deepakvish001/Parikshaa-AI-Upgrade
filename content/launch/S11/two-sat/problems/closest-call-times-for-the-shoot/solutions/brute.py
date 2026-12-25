import itertools
import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    times = [data[2 + 2 * i:4 + 2 * i] for i in range(n)]
    bans = [data[2 + 2 * n + 4 * i:6 + 2 * n + 4 * i] for i in range(m)]
    best = -1
    for pick in itertools.product((1, 2), repeat=n):
        if any(pick[a - 1] == p and pick[b - 1] == q for a, p, b, q in bans):
            continue
        chosen = [times[i][pick[i] - 1] for i in range(n)]
        gap = max(chosen) - min(chosen)
        if best < 0 or gap < best:
            best = gap
    print(best)


main()
