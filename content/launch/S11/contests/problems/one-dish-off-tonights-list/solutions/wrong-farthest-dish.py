import sys


def best_drop(n, parent, length, listed):
    # parent[i], length[i] describe the cable above dish i (i = 2..n). Return (total, dish).
    count = [0] * (n + 1)
    owner = [0] * (n + 1)
    saved = [0] * (n + 1)
    for d in listed:
        count[d] += 1
        owner[d] += d
    total = 0
    for v in range(n, 1, -1):
        if count[v]:
            total += length[v]  # viz: cable
            if count[v] == 1:
                saved[owner[v]] += length[v]
            count[parent[v]] += count[v]
            owner[parent[v]] += owner[v]
    depth = [0] * (n + 1)
    for v in range(2, n + 1):
        depth[v] = depth[parent[v]] + length[v]
    dish = min(listed, key=lambda d: (-depth[d], d))
    return total - saved[dish], dish


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    parent = [0, 0] + data[2:n + 1]
    length = [0, 0] + data[n + 1:2 * n]
    listed = data[2 * n:2 * n + k]
    print(*best_drop(n, parent, length, listed))


main()
