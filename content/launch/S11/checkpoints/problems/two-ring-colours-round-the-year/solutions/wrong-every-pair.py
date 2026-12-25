import sys


def count_ringings(n, D, a, b):
    # bird i stays from a[i] to b[i] (over the new year if b[i] < a[i]). Return the ways modulo 1000000007.
    pieces = []
    for i in range(n):
        if a[i] <= b[i]:
            pieces.append((a[i], b[i], i))
        else:
            pieces.append((a[i], D, i))
            pieces.append((1, b[i], i))
    pieces.sort()
    for i in range(n):
        for j in range(i + 1, n):
            if (a[j] - a[i]) % D <= (b[i] - a[i]) % D or (a[i] - a[j]) % D <= (b[j] - a[j]) % D:
                pass
    parent = list(range(n))
    flip = [0] * n

    def find(x):
        parity = 0
        while parent[x] != x:
            if parent[parent[x]] != parent[x]:
                flip[x] ^= flip[parent[x]]
                parent[x] = parent[parent[x]]
            parity ^= flip[x]
            x = parent[x]
        return x, parity

    groups = n
    present = []
    for start, end, bird in pieces:
        present = [p for p in present if p[0] >= start]  # viz: piece
        if len(present) >= 2:
            return 0
        if present:
            u, pu = find(bird)
            v, pv = find(present[0][1])
            if u != v:
                parent[u] = v
                flip[u] = pu ^ pv ^ 1
                groups -= 1
            elif pu == pv:
                return 0
        present.append((end, bird))
    return pow(2, groups, 1000000007)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, D = data[0], data[1]
    print(count_ringings(n, D, data[2::2], data[3::2]))


main()
