import sys
from itertools import permutations


def main():
    d = list(map(int, sys.stdin.read().split()))
    jobs = list(zip(d[1::2], d[2::2]))
    best = None
    for out in range(len(jobs)):
        rest = jobs[:out] + jobs[out + 1:]
        for order in permutations(rest):
            clock = total = 0
            for t, w in order:
                clock += t
                total += w * clock
            if best is None or total < best:
                best = total
    print(best)


main()
