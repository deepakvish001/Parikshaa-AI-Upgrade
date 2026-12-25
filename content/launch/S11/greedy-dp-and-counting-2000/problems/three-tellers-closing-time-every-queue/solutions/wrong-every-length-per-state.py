import sys


def main():
    n, m = map(int, sys.stdin.read().split())
    mod = 1000000007
    ways = {(0, 0): 1}
    total = 0
    for _ in range(n):
        new = {}
        gain = 0
        for (a, b), w in ways.items():
            for x in range(1, m + 1):
                step = min(x, a)
                gain += w * step
                key = tuple(sorted((x - step, a - step, b - step)))[1:]
                new[key] = (new.get(key, 0) + w) % mod
        total = (total * m + gain) % mod
        ways = new
    for (a, b), w in ways.items():
        total += b * w
    print(total % mod)


main()
