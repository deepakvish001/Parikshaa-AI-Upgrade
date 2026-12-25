import sys
from itertools import product


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    height = data[2:2 + n]
    rest = data[2 + n:]
    ramps = [tuple(rest[4 * i:4 * i + 4]) for i in range(m)]
    built = sorted(set(x for x in height if x != -1))
    if not built:
        print(0)
        return
    options = built
    if built[-1] - built[0] <= 5:
        options = list(range(built[0], built[-1] + 1))
    free = [i for i in range(n) if height[i] == -1]
    best = None
    for choice in product(options, repeat=len(free)):
        for i, x in zip(free, choice):
            height[i] = x
        total = 0
        for u, v, up, down in ramps:
            diff = height[v - 1] - height[u - 1]
            total += up * diff if diff > 0 else -down * diff
        if best is None or total < best:
            best = total
    print(best)


main()
