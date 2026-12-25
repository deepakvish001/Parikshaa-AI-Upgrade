import sys
from itertools import permutations


def main():
    v = list(map(int, sys.stdin.read().split()))
    n = v[0]
    crate = [(v[1 + 3 * i], v[2 + 3 * i], v[3 + 3 * i]) for i in range(n)]
    best = 10**18
    for order in permutations(range(n)):
        done = {0}
        time, worst, ok = 0, 0, True
        for i in order:
            p, t, d = crate[i]
            if p not in done:
                ok = False
                break
            done.add(i + 1)
            time += t
            worst = max(worst, time - d)
        if ok:
            best = min(best, worst)
    print(best)


main()
