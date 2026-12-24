import sys


def main():
    data = sys.stdin.read().split()
    n, s = int(data[0]), int(data[1])
    x = [int(v) for v in data[2:2 + n]]
    r = [int(v) for v in data[2 + n:]]
    best = None
    for order in itertools.permutations(range(n)):
        at, time, lost = s, 0, 0
        for k in order:
            step = x[k] - at
            time += step if step > 0 else -2 * step
            at = x[k]
            lost += r[k] * time
        if best is None or lost < best:
            best = lost
    print(best)


import itertools

main()
