import sys
from itertools import permutations


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m, s = d[:3]
    rate = [0] + d[3:3 + n]
    rest = d[3 + n:]
    files = [(rest[2 * j], rest[2 * j + 1]) for j in range(m)]
    best = None
    for order in permutations(files):
        left = [0] * (n + 1)
        for c, t in order:
            left[c] += 1
        clock, total, last, done = 0, 0, 0, []
        for c, t in order:
            if c != last:
                clock += s
                last = c
            clock += t
            left[c] -= 1
            if left[c] == 0:
                total += rate[c] * clock
                done.append(c)
        if best is None or (total, done) < best:
            best = (total, done)
    print(best[0])
    print(*best[1])


main()
