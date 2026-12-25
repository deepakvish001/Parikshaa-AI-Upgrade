import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    log = data[2:]

    def sweep(values):
        sets = []
        now = None
        for v in values:
            if now is None:
                near = set(range(1, m + 1))
            else:
                near = {z + d for z in now for d in (-1, 0, 1) if 1 <= z + d <= m}
            now = near if v == 0 else near & {v}
            sets.append(now)
        return sets

    left = sweep(log)
    right = sweep(log[::-1])[::-1]
    both = [x & y for x, y in zip(left, right)]
    if any(not s for s in both):
        print(-1)
    else:
        print(sum(len(s) == 1 for s in both))


main()
