import sys
import itertools


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    lanes = [data[2 + 4 * i:6 + 4 * i] for i in range(m)]
    best = -1
    for pick in itertools.product(*[range(lo, hi + 1) for _, _, lo, hi in lanes]):
        net = [0] * (n + 1)
        for (u, v, _, _), k in zip(lanes, pick):
            net[u] -= k
            net[v] += k
        if any(net[s] for s in range(2, n)):
            continue
        if best < 0 or -net[1] < best:
            best = -net[1]
    print(best)


main()
