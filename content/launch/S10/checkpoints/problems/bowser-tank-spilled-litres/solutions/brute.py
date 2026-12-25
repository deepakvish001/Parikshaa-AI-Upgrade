import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q, cap = next(data), next(data), next(data)
    d = [next(data) for _ in range(n)]
    for _ in range(q):
        kind = next(data)
        if kind == 1:
            i, v = next(data), next(data)
            d[i - 1] = v
        else:
            l, r, level = next(data), next(data), next(data)
            spilled = 0
            for step in d[l - 1 : r]:
                level += step
                if level > cap:
                    spilled += level - cap
                    level = cap
                elif level < 0:
                    level = 0
            print(level, spilled)


main()
