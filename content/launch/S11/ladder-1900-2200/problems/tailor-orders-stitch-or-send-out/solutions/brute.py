import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    jobs = [data[1 + 3 * i:4 + 3 * i] for i in range(n)]
    best = None
    for mask in range(1 << n):
        kept = [jobs[i] for i in range(n) if mask >> i & 1]
        fees = sum(jobs[i][2] for i in range(n) if not mask >> i & 1)
        for order in itertools.permutations(kept):
            hour = 0
            cost = fees
            for t, w, f in order:
                hour += t
                cost += w * hour
            if best is None or cost < best:
                best = cost
    print(best)


import itertools
main()
