import sys


def link_scores(badge, queries):
    # queries: list of (l, r), positions from 1. Return the list of scores.
    n = len(badge)
    block = max(1, int(n / max(1, len(queries)) ** 0.5) + 1)
    order = sorted(range(len(queries)), key=lambda i: ((queries[i][0] - 1) // block, queries[i][1]))
    answer = [0] * len(queries)
    size = n + 2
    last_block = -1
    present = length = None
    score = right = edge = 0

    for i in order:
        l, r = queries[i][0] - 1, queries[i][1]
        current = l // block
        if current != last_block:
            last_block = current
            present = [0] * size
            length = [0] * size
            score = 0
            edge = right = min(n, (current + 1) * block)
        while right < r:
            v = badge[right]
            right += 1
            if not present[v]:
                present[v] = 1
                a, b = length[v - 1], length[v + 1]
                t = a + b + 1
                score += t * t - a * a - b * b
                length[v - a] = length[v + b] = t
        saved = score
        undo = []
        for p in range(l, min(r, edge)):
            v = badge[p]
            if not present[v]:
                a, b = length[v - 1], length[v + 1]
                t = a + b + 1
                undo.append((v, v - a, length[v - a], v + b, length[v + b]))
                present[v] = 1
                score += t * t - a * a - b * b  # viz: add
                length[v - a] = length[v + b] = t
        answer[i] = score
        for v, x, old_x, y, old_y in reversed(undo):
            present[v] = 0
            length[y] = old_y
            length[x] = old_x
        score = saved
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    badge = data[2:n + 2]
    queries = [(data[n + 2 + 2 * i], data[n + 3 + 2 * i]) for i in range(q)]
    print("\n".join(map(str, link_scores(badge, queries))))


main()
