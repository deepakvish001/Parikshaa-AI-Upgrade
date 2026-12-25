import sys


MOD = 1000000007


def ways_after_each(a, b, cells):
    # a, b: wishes of rows and columns. cells: list of (row, column), 1-based. Return k counts.
    h = len(a)
    odd = a + b
    parent = list(range(len(odd)))
    size = [1] * len(odd)
    bad = 0
    used = [False] * len(odd)
    power = 1
    out = []
    for r, c in cells:
        x = r - 1
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        y = h + c - 1
        while parent[y] != y:
            parent[y] = parent[parent[y]]
            y = parent[y]
        for v in (r - 1, h + c - 1):
            if not used[v]:
                used[v] = True
                bad += odd[v]
        if x == y:
            power = power * 2 % MOD
        else:
            if size[x] < size[y]:
                x, y = y, x
            bad -= odd[x] + odd[y]
            parent[y] = x
            size[x] += size[y]
            odd[x] ^= odd[y]
            bad += odd[x]
        out.append(0 if bad else power)  # viz: add
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    h, w, k = data[:3]
    a = data[3:3 + h]
    b = data[3 + h:3 + h + w]
    rest = data[3 + h + w:]
    cells = [(rest[2 * i], rest[2 * i + 1]) for i in range(k)]
    print(*ways_after_each(a, b, cells))


main()
