import sys
from itertools import permutations


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    t = data[2:2 + n]
    blocks = list(zip(data[2 + n::2], data[3 + n::2]))
    best = None
    for order in permutations(t):
        now = 0
        at = 0
        for need in order:
            while at < m and now + need > blocks[at][0]:
                now = max(now, blocks[at][1])
                at += 1
            now += need
        if best is None or now < best:
            best = now
    print(best)


main()
