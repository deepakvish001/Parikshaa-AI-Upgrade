import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    jobs = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
    best = None
    for order in itertools.permutations(jobs):
        have = start = 0
        for need, change in order:
            start = max(start, need - have)
            have += change
        if best is None or start < best:
            best = start
    print(best)


import itertools
main()
