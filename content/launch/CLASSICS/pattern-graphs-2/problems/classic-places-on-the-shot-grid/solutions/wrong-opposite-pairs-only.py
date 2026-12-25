import sys


def order_of(k, rules):
    after = [[] for _ in range(k + 1)]
    waiting = [0] * (k + 1)
    for a, b in rules:
        after[a].append(b)
        waiting[b] += 1
    order = [x for x in range(1, k + 1) if waiting[x] == 0]
    head = 0
    while head < len(order):
        u = order[head]  # viz: take
        head += 1
        for v in after[u]:
            waiting[v] -= 1
            if waiting[v] == 0:
                order.append(v)
    return order


def place_actors(k, above, left):
    # above and left are lists of (a, b) pairs. Return the k x k grid, or None if impossible.
    rows = order_of(k, above)
    cols = order_of(k, left)
    for rules in (above, left):
        seen = set(rules)
        if any((b, a) in seen for a, b in seen):
            return None
    rows = rows + [x for x in range(1, k + 1) if x not in rows]
    cols = cols + [x for x in range(1, k + 1) if x not in cols]
    column = [0] * (k + 1)
    for j, x in enumerate(cols):
        column[x] = j
    grid = [[0] * k for _ in range(k)]
    for i, x in enumerate(rows):
        grid[i][column[x]] = x
    return grid


def main():
    data = sys.stdin.read().split()
    k, r, c = int(data[0]), int(data[1]), int(data[2])
    nums = [int(x) for x in data[3:]]
    pairs = [(nums[2 * i], nums[2 * i + 1]) for i in range(r + c)]
    grid = place_actors(k, pairs[:r], pairs[r:])
    if grid is None:
        print(-1)
    else:
        for line in grid:
            print(*line)


main()
