import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    value = data[2:2 + n]
    need = [0] * n
    for i in range(m):
        u, w = data[2 + n + 2 * i:4 + n + 2 * i]
        need[u - 1] |= 1 << (w - 1)
    best = [None] * n
    for mask in range(1, 1 << n):
        inside = [i for i in range(n) if mask >> i & 1]
        if any(need[i] & ~mask for i in inside):
            continue
        total = sum(value[i] for i in inside)
        for i in inside:
            if best[i] is None or total > best[i]:
                best[i] = total
    print(*best)


main()
