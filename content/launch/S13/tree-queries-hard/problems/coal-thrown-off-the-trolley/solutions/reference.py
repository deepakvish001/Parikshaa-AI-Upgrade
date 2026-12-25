import sys


def coal_thrown(n, p, ops):
    # p[i] is the cave from which cave i was dug. ops[i] is one line: {1, u, v, a, c} or {2, u, v, x}.
    # Return the answers of the lines of kind 2, in order.
    under, heavy = [1] * (n + 1), [0] * (n + 1)
    for v in range(n, 1, -1):
        under[p[v]] += under[v]
    for v in range(2, n + 1):
        if heavy[p[v]] == 0 or under[v] > under[heavy[p[v]]]:
            heavy[p[v]] = v
    top, place, length = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    for v in range(1, n + 1):
        if v > 1 and heavy[p[v]] == v:
            top[v], place[v] = top[p[v]], place[p[v]] + 1
        else:
            top[v] = v
        length[top[v]] += 1
    base, width, cells = [0] * (n + 1), [1] * (n + 1), 0
    for v in range(1, n + 1):
        if top[v] == v:
            while width[v] < length[v]:
                width[v] *= 2
            base[v] = cells
            cells += 2 * width[v]
    free = 10**15  # the limit of a block of idle posts
    total, go_down, go_up = [0] * cells, [free] * cells, [free] * cells
    mark = [None] * cells
    load = given = 0

    def cover(cell, k, numbers):
        total[cell] = k * numbers[0]
        go_down[cell] = go_up[cell] = numbers[1]
        mark[cell] = numbers

    def push(b, x, half):
        if mark[b + x] is not None:
            cover(b + 2 * x, half, mark[b + x])
            cover(b + 2 * x + 1, half, mark[b + x])
            mark[b + x] = None

    def paint(b, x, lo, hi, i, j, numbers):
        if i <= lo and hi <= j:
            cover(b + x, hi - lo + 1, numbers)
            return
        mid = (lo + hi) // 2
        push(b, x, mid - lo + 1)
        if i <= mid:
            paint(b, 2 * x, lo, mid, i, j, numbers)
        if j > mid:
            paint(b, 2 * x + 1, mid + 1, hi, i, j, numbers)
        near, far = b + 2 * x, b + 2 * x + 1
        total[b + x] = total[near] + total[far]
        go_down[b + x] = min(go_down[near] + total[far], go_down[far])
        go_up[b + x] = min(go_up[far] + total[near], go_up[near])

    def ride(b, x, lo, hi, i, j, limit):
        nonlocal load, given
        if i <= lo and hi <= j:
            load = min(load + total[b + x], limit[b + x])
            given += total[b + x]
            return
        mid = (lo + hi) // 2
        push(b, x, mid - lo + 1)
        parts = [(2 * x, lo, mid), (2 * x + 1, mid + 1, hi)]
        if limit is go_up:
            parts.reverse()
        for y, from_, to in parts:
            if from_ <= j and i <= to:
                ride(b, y, from_, to, i, j, limit)

    answers = []
    for op in ops:
        u, v = op[1], op[2]
        up, down = [], []  # pieces (chain, first place, last place) of the way up and of the way down
        while top[u] != top[v]:
            if top[u] > top[v]:
                up.append((top[u], 0, place[u]))
                u = p[top[u]]
            else:
                down.append((top[v], 0, place[v]))
                v = p[top[v]]
        if place[u] >= place[v]:
            up.append((top[u], place[v], place[u]))
        else:
            down.append((top[u], place[u], place[v]))
        if op[0] == 1:
            for head, i, j in up + down:
                paint(base[head], 1, 0, width[head] - 1, i, j, (op[3], op[4]))
            pieces = len(up) + len(down)  # viz: change
        else:
            load, given = op[3], 0
            for head, i, j in up:
                ride(base[head], 1, 0, width[head] - 1, i, j, go_up)
            for head, i, j in reversed(down):
                ride(base[head], 1, 0, width[head] - 1, i, j, go_down)
            answers.append(op[3] + given - load)  # viz: ask
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    p = [0, 0] + data[2:n + 1]
    at = n + 1
    need = (0, 5, 4)  # how many numbers a line of each kind has
    ops = []
    for _ in range(q):
        ops.append(data[at:at + need[data[at]]])
        at += need[data[at]]
    print("\n".join(map(str, coal_thrown(n, p, ops))))


main()
