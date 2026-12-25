import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, m = next(data), next(data)
    used = set()
    day = 0
    for _ in range(n):
        pair = []
        for _ in range(2):
            h = next(data)
            k = next(data)
            pair.append((h, [next(data) for _ in range(k)]))
        for h, tools in sorted(pair, key=lambda r: r[0]):
            if not used.intersection(tools):
                used.update(tools)
                day = max(day, h)
                break
        else:
            print(-1)
            return
    print(day)


main()
