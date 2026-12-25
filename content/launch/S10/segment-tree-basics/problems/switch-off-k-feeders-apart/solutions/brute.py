import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    load = [next(data) for _ in range(n)]
    for _ in range(q):
        t, a, b, k = next(data), next(data), next(data), next(data)
        if t == 1:
            load[a - 1] = b
            continue
        low = -(10**18)
        off = [low] * 4
        on = [0, low, low, low]
        for x in load[a - 1:b]:
            off, on = [low] + [on[c] + x for c in range(3)], [max(on[c], off[c]) for c in range(4)]
        best = max(on[k], off[k])
        print(best if best >= 0 else -1)


main()
