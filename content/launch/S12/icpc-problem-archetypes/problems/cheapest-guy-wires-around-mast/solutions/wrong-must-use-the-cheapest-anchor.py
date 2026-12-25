import sys


def cheapest_anchors(xs, ys, costs):
    none = 10**18

    def key(x, y):
        if y == 0:
            return (0 if x > 0 else 1, -float("inf"))
        return (0 if y > 0 else 1, -x / y)

    cheap = {}
    for x, y, c in zip(xs, ys, costs):
        own = key(x, y)
        if c < cheap.get(own, none):
            cheap[own] = c
        cheap.setdefault(key(-x, -y), none)
    cost = [cheap[k] for k in sorted(cheap)]
    m = len(cost)
    half = m // 2
    size = 1
    while size < 2 * m:
        size *= 2
    first = [none] * (2 * size)
    second = [none] * (2 * size)
    pair = [none] * (2 * size)
    for k in range(2 * m):
        first[size + k] = cost[k % m]
        second[size + k] = cost[(k + half) % m]
    for node in range(size - 1, 0, -1):
        a, b = 2 * node, 2 * node + 1
        first[node] = min(first[a], first[b])
        second[node] = min(second[a], second[b])
        pair[node] = min(pair[a], pair[b], first[a] + second[b])

    best = none
    for a in range(m):
        if cost[a] != min(cost):
            continue
        start = (a + half) % m
        low = start + 1 + size
        high = start + half + size
        left_first = left_pair = right_second = right_pair = none
        while low < high:
            if low & 1:
                left_pair = min(left_pair, pair[low], left_first + second[low])
                left_first = min(left_first, first[low])
                low += 1
            if high & 1:
                high -= 1
                right_pair = min(right_pair, pair[high], first[high] + right_second)
                right_second = min(right_second, second[high])
            low //= 2
            high //= 2
        total = cost[a] + min(left_pair, right_pair, left_first + right_second)
        best = min(best, total)  # viz: try
    lines = sorted(cost[k] + cost[k + half] for k in range(half) if cost[k] < none and cost[k + half] < none)
    if len(lines) > 1:
        best = min(best, lines[0] + lines[1])
    return best if best < none else -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    end = 1 + 3 * data[0]
    print(cheapest_anchors(data[1:end:3], data[2:end:3], data[3:end:3]))


main()
