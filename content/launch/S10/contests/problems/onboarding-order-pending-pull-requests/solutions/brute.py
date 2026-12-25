import sys
from itertools import permutations


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    d = data[2:2 + n]
    g = data[2 + n:2 + 2 * n]
    rest = data[2 + 2 * n:]
    prs = [(rest[2 * t], rest[2 * t + 1]) for t in range(m)]
    best = None
    for order in permutations(range(n)):
        done = 0
        day = 0
        finish = []
        valid = True
        for i in order:
            if g[i] & ~done:
                valid = False
                break
            done |= 1 << i
            day += d[i]
            finish.append((i, day))
        if not valid:
            continue
        total = 0
        for need, mask in prs:
            seen = 0
            for i, when in finish:
                if mask >> i & 1:
                    seen += 1
                    if seen == need:
                        total += when
                        break
        if best is None or total < best:
            best = total
    print(best)


main()
