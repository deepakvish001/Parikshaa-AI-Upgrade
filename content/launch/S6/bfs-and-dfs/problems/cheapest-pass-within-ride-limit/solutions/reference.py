import sys


def cheapest_pass(n, u, v, w, k):
    # Return the smallest pass level that reaches n within k rides, or -1.
    if n == 1:
        return 0
    ferry = [[] for _ in range(n + 1)]
    for a, b, c in zip(u, v, w):
        ferry[a].append((b, c))
        ferry[b].append((a, c))

    def enough(level):
        rides = [-1] * (n + 1)
        rides[1] = 0
        queue = [1]
        for x in queue:
            for y, c in ferry[x]:
                if c <= level and rides[y] < 0:
                    rides[y] = rides[x] + 1
                    queue.append(y)
        return 0 <= rides[n] <= k  # viz: check

    levels = sorted(set(w))
    if not levels or not enough(levels[-1]):
        return -1
    low, high = 0, len(levels) - 1
    while low < high:
        mid = (low + high) // 2  # viz: try
        if enough(levels[mid]):
            high = mid
        else:
            low = mid + 1
    return levels[low]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k = data[0], data[2]
    print(cheapest_pass(n, data[3::3], data[4::3], data[5::3], k))


main()
