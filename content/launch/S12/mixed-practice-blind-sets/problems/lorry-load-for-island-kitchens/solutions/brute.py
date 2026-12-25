import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    need = tuple(data[2:2 + m])
    c = data[2 + m:]
    best = -1
    for l in range(n):
        states = {(0,) * m}
        for r in range(l, n):
            new = set(states)
            for got in states:
                for j in range(m):
                    if c[r] >> j & 1 and got[j] < need[j]:
                        new.add(got[:j] + (got[j] + 1,) + got[j + 1:])
            states = new
            if need in states:
                if best < 0 or r - l + 1 < best:
                    best = r - l + 1
                break
    print(best)


main()
