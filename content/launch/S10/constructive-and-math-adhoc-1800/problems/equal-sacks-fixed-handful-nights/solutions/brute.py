import sys
from itertools import combinations


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k, a = d[0], d[1], d[2:]
    low = min(a)
    start = tuple(sorted(x - low for x in a))
    limit = start[-1]
    seen = {start}
    front = [start]
    nights = 0
    while front:
        if any(s[-1] == 0 for s in front):
            print(nights)
            return
        nxt = []
        for s in front:
            for c in combinations(range(n), k):
                t = list(s)
                for i in c:
                    t[i] += 1
                m = min(t)
                t = tuple(sorted(x - m for x in t))
                if t[-1] <= limit + 1 and t not in seen:
                    seen.add(t)
                    nxt.append(t)
        front = nxt
        nights += 1
    print(-1)


main()
