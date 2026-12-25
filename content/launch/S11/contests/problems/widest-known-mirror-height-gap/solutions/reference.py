import sys


def widest_gap(n, readings):
    # readings is a list of (u, v, d): height[v] - height[u] = d. Return the largest known difference.
    near = [[] for _ in range(n + 1)]
    for u, v, d in readings:
        near[u].append((v, d))
        near[v].append((u, -d))
    height = [None] * (n + 1)
    best = 0
    for start in range(1, n + 1):
        if height[start] is not None:
            continue
        height[start] = 0
        queue = [start]
        low = high = 0
        for x in queue:
            for y, d in near[x]:
                if height[y] is None:
                    height[y] = height[x] + d  # viz: set
                    low = min(low, height[y])
                    high = max(high, height[y])
                    queue.append(y)
        best = max(best, high - low)
    return best


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    it = iter(map(int, data[2:]))
    readings = list(zip(it, it, it))
    print(widest_gap(n, readings))


main()
