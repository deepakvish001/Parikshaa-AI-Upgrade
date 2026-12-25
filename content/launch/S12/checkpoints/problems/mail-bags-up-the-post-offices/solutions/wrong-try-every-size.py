import sys


def winning_moves(k, p, a):
    # p[i] is the office above office i, for i = 2..n; a[i] is its bags. Index 0 is not used.
    n = len(a) - 1
    size = k + 1
    odd = [False] * (n + 1)
    total = 0
    for v in range(2, n + 1):
        odd[v] = not odd[p[v]]
        if odd[v]:
            total ^= a[v] % size
    if total == 0:
        return 0
    count = 0
    for v in range(2, n + 1):
        u = v if odd[v] else p[v]
        for t in range(1, min(k, a[v]) + 1):
            after = (a[u] - t if odd[v] else a[u] + t) % size
            if total ^ (a[u] % size) ^ after == 0:
                count += 1
    return count
    for v in range(2, n + 1):
        u = v if odd[v] else p[v]
        now = a[u] % size
        want = now ^ total
        if want < size:
            t = (now - want) % size if odd[v] else (want - now) % size
            if 1 <= t <= a[v]:
                count += 1  # viz: good
    return count


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    p = [0, 0] + data[2:n + 1]
    a = [0] + data[n + 1:]
    print(winning_moves(k, p, a))


main()
