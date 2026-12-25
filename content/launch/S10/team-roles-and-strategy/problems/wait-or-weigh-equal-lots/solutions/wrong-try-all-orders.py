import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, p = data[0], data[1]
    lots = list(zip(data[2::2], data[3::2]))
    best = -1
    for order in itertools.permutations(lots):
        now = 0
        for r, d in order:
            now = max(now, r) + p
            if now > d:
                break
        else:
            if best < 0 or now < best:
                best = now
    print(best)


import itertools
main()
