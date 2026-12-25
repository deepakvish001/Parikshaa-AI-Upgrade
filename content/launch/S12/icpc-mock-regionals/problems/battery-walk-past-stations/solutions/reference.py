import sys


def walk_stations(a, C, events):
    # events holds (1, i, v, 0) or (2, l, r, x). Return the answers of type 2.
    INF = 10**18
    size = 1
    while size < len(a):
        size *= 2
    total = [0] * (2 * size)
    cap = [INF] * (2 * size)
    need = [0] * (2 * size)

    def set_leaf(node, value):
        total[node], cap[node], need[node] = value, C, max(0, -value)

    def join(node):
        left, right = 2 * node, 2 * node + 1
        total[node] = total[left] + total[right]
        through = cap[left] + total[right]
        cap[node] = through if through < cap[right] else cap[right]
        if cap[left] >= need[right]:
            shifted = need[right] - total[left]
            need[node] = shifted if shifted > need[left] else need[left]
        else:
            need[node] = INF

    for i, value in enumerate(a):
        set_leaf(size + i, value)
    for node in range(size - 1, 0, -1):
        join(node)

    answers = []
    for kind, first, second, x in events:
        if kind == 1:
            node = size + first - 1
            set_leaf(node, second)
            node //= 2
            while node:
                join(node)
                node //= 2
            continue
        lo, hi = size + first - 1, size + second
        left_side, right_side = [], []
        while lo < hi:
            if lo & 1:
                left_side.append(lo)
                lo += 1
            if hi & 1:
                hi -= 1
                right_side.append(hi)
            lo //= 2
            hi //= 2
        for node in left_side + right_side[::-1]:
            if x >= need[node]:
                x = min(x + total[node], cap[node])  # viz: block
                continue
            while node < size:
                node *= 2
                if x >= need[node]:
                    x = min(x + total[node], cap[node])
                    node += 1
            x = -(node - size + 1)  # viz: stop
            break
        answers.append(x)
    return answers


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q, C = next(data), next(data), next(data)
    a = [next(data) for _ in range(n)]
    events = []
    for _ in range(q):
        kind, first, second = next(data), next(data), next(data)
        x = next(data) if kind == 2 else 0
        events.append((kind, first, second, x))
    print(*walk_stations(a, C, events), sep="\n")


main()
