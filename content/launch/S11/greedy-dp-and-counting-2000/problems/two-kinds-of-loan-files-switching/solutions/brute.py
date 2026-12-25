import sys
from itertools import permutations


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, s = data[0], data[1], data[2]
    files = [(data[3 + 2 * i], data[4 + 2 * i], 0 if i < n else 1) for i in range(n + m)]
    best = -1
    for order in permutations(files):
        t, last, ok = 0, None, True
        for p, d, kind in order:
            if last is not None and kind != last:
                t += s
            t += p
            last = kind
            if t > d:
                ok = False
                break
        if ok and (best < 0 or t < best):
            best = t
    print(best)


main()
