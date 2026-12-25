import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    height = data[2:2 + n]
    rest = data[2 + n:]
    near = [[] for _ in range(n)]
    ramps = [tuple(rest[4 * i:4 * i + 4]) for i in range(m)]
    for u, v, up, down in ramps:
        near[u - 1].append((v - 1, down, up))
        near[v - 1].append((u - 1, up, down))
    built = sorted(set(x for x in height if x != -1))
    if not built:
        print(0)
        return
    free = [i for i in range(n) if height[i] == -1]
    for i in free:
        height[i] = built[len(built) // 2]

    def cost(i, x):
        return sum((x - height[j]) * a if x > height[j] else (height[j] - x) * b for j, a, b in near[i])

    changed = True
    while changed:
        changed = False
        for i in free:
            now = cost(i, height[i])
            for x in built:
                if cost(i, x) < now:
                    now = cost(i, x)
                    height[i] = x
                    changed = True
    print(sum(up * max(0, height[v - 1] - height[u - 1]) + down * max(0, height[u - 1] - height[v - 1]) for u, v, up, down in ramps))


main()
