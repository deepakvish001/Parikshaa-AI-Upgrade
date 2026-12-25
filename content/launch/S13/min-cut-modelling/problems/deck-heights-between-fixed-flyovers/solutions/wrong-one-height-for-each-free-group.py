import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    height = [-1] + data[2:2 + n]
    rest = data[2 + n:]
    ramps = [tuple(rest[4 * i:4 * i + 4]) for i in range(m)]
    group = list(range(n + 1))

    def lead(i):
        while group[i] != i:
            group[i] = group[group[i]]
            i = group[i]
        return i

    for u, v, up, down in ramps:
        if height[u] == -1 and height[v] == -1:
            group[lead(u)] = lead(v)
    built = sorted(set(x for x in height if x != -1))
    pulls = {}
    total = 0
    for u, v, up, down in ramps:
        if height[u] != -1 and height[v] != -1:
            total += up * max(0, height[v] - height[u]) + down * max(0, height[u] - height[v])
        elif height[u] != -1:
            pulls.setdefault(lead(v), []).append((height[u], up, down))
        elif height[v] != -1:
            pulls.setdefault(lead(u), []).append((height[v], down, up))
    for row in pulls.values():
        total += min(sum((x - h) * a if x > h else (h - x) * b for h, a, b in row) for x in built)
    print(total)


main()
