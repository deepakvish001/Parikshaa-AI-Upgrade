import sys


def flash_seconds(n, T, k, a):
    # a[i] is the gap of camera i. Return (count, first).
    same = [0] * (T + 1)
    for x in a:
        if x <= T:
            same[x] += 1
    flashes = [0] * (T + 1)
    for d in range(1, T + 1):
        if same[d]:
            add = same[d]
            flashes[d::d] = [v + add for v in flashes[d::d]]  # viz: spread
    total, first = 0, 0
    for t in range(1, T + 1):
        if flashes[t] == k:
            total += 1
            if first == 0:
                first = t
    return total, first


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, T, k = data[:3]
    print(*flash_seconds(n, T, k, data[3:]))


main()
