import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, m = data[:3]
    a = data[3:]
    cost = [[0, 0] for _ in range(30)]
    for p, q in zip(a, a[1:]):
        if p != q:
            cost[(p ^ q).bit_length() - 1][0 if p > q else 1] += 1
    base = sum(1 << h for h in range(30) if cost[h][1] < cost[h][0])
    if sum(min(c) for c in cost) > k:
        print(-1)
        return
    free = [h for h in range(30) if cost[h] == [0, 0]]
    if m > 1 << len(free):
        print(-1)
        return
    for i, h in enumerate(free):
        if (m - 1) >> i & 1:
            base |= 1 << h
    print(base)


main()
