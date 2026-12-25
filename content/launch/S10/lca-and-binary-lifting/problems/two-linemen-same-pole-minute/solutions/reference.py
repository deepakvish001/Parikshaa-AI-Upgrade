import sys


def meet_minutes(n, parent, trips):
    # trips holds (a, b, c, d, s). Return a list with one minute (or -1) per pair.
    depth = [0] * (n + 1)
    for i in range(2, n + 1):
        depth[i] = depth[parent[i]] + 1
    up = [[1, 1] + parent[2:]]
    for k in range(1, n.bit_length()):
        jump = up[-1]
        up.append([jump[p] for p in jump])

    def meet(a, b):
        if depth[a] < depth[b]:
            a, b = b, a
        gap = depth[a] - depth[b]
        level = 0
        while gap:
            if gap & 1:
                a = up[level][a]
            gap >>= 1
            level += 1
        if a == b:
            return a
        for jump in reversed(up):
            if jump[a] != jump[b]:
                a, b = jump[a], jump[b]
        return parent[a]

    def dist(a, b):
        return depth[a] + depth[b] - 2 * depth[meet(a, b)]

    def middle(a, b, c):
        return max((meet(a, b), meet(a, c), meet(b, c)), key=depth.__getitem__)

    def solve(a, b, c, d, s):
        x, y = middle(a, b, c), middle(a, b, d)
        if x == y and dist(c, x) + dist(x, d) != dist(c, d):
            return -1
        first, last = dist(a, x), dist(a, y)
        if first > last:
            x, y, first, last = y, x, last, first
        span = last - first
        cx, cy = dist(c, x), dist(c, y)
        if cx < cy:
            return first if first == s + cx else -1
        twice = s + cy + span - first
        if twice % 2 or not 0 <= twice <= 2 * span:
            return -1
        return first + twice // 2

    answers = []
    for a, b, c, d, s in trips:
        answers.append(solve(a, b, c, d, s))  # viz: pair
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    parent = [0, 0] + data[2:n + 1]
    rest = data[n + 1:]
    trips = [rest[5 * i:5 * i + 5] for i in range(q)]
    print("\n".join(map(str, meet_minutes(n, parent, trips))))


main()
