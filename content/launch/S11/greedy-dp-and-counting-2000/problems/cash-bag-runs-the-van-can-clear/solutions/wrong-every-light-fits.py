import sys


def count_runs(C, K, w):
    # Return the number of runs of neighbouring bags that need at most K trips.
    n = len(w)
    key = [(2 * x, 0) if 2 * x <= C else (2 * (C - x), 1) for x in w]
    place = [0] * n
    for position, i in enumerate(sorted(range(n), key=key.__getitem__)):
        place[i] = position
    size = 1
    while size < n:
        size *= 2
    opened, closed, matched = [0] * (2 * size), [0] * (2 * size), [0] * (2 * size)

    def put(i, present):
        node = size + place[i]
        light = 2 * w[i] <= C
        opened[node] = present if light else 0
        closed[node] = 0 if light else present
        node >>= 1
        while node:
            a = 2 * node
            b = a + 1
            x, y = opened[a], closed[b]
            m = x if x < y else y
            opened[node] = x - m + opened[b]
            closed[node] = closed[a] + y - m
            matched[node] = matched[a] + matched[b] + m
            node >>= 1

    left = total = 0
    for right in range(n):
        put(right, 1)
        while max(matched[1] + closed[1], (matched[1] * 2 + closed[1] + opened[1] + 1) // 2) > K:
            put(left, 0)
            left += 1
        total += right - left + 1  # viz: count
    return total


def main():
    data = sys.stdin.buffer.read().split()
    C, K = int(data[1]), int(data[2])
    w = [int(x) for x in data[3:]]
    print(count_runs(C, K, w))


main()
