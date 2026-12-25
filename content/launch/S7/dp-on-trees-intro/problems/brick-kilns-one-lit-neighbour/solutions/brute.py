import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    value = data[1:1 + n]
    up = data[1 + n:]
    best = 0
    for mask in range(1 << n):
        near = [0] * n
        for v in range(1, n):
            p = up[v - 1] - 1
            if mask >> v & 1 and mask >> p & 1:
                near[v] += 1
                near[p] += 1
        if max(near) <= 1:
            total = sum(value[i] for i in range(n) if mask >> i & 1)
            best = max(best, total)
    print(best)


main()
