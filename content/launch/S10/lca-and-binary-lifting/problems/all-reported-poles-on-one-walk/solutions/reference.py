import sys


def on_one_route(n, parent, lists):
    # lists is a list of pole lists. Return one bool per list.
    levels = n.bit_length()
    depth = [0] * (n + 1)
    for i in range(2, n + 1):
        depth[i] = depth[parent[i]] + 1
    up = [[1, 1] + parent[2:]]
    for k in range(1, levels):
        prev = up[-1]
        up.append([prev[p] for p in prev])

    def dist(a, b):
        total = depth[a] + depth[b]
        if depth[a] < depth[b]:
            a, b = b, a
        d = depth[a] - depth[b]
        for k in range(levels):
            if d >> k & 1:
                a = up[k][a]
        if a != b:
            for k in range(levels - 1, -1, -1):
                if up[k][a] != up[k][b]:
                    a, b = up[k][a], up[k][b]
            a = up[0][a]
        return total - 2 * depth[a]

    answers = []
    for poles in lists:
        a = max(poles, key=depth.__getitem__)
        far = [dist(a, x) for x in poles]
        length = max(far)
        b = poles[far.index(length)]
        good = True
        for x, from_a in zip(poles, far):
            if from_a + dist(x, b) != length:  # viz: check
                good = False
        answers.append(good)
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    parent = [0, 0] + data[2:n + 1]
    at = n + 1
    lists = []
    for _ in range(q):
        k = data[at]
        lists.append(data[at + 1:at + 1 + k])
        at += k + 1
    print("\n".join("YES" if good else "NO" for good in on_one_route(n, parent, lists)))


main()
