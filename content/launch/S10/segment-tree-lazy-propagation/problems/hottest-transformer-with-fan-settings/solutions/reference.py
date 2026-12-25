import sys


def hottest(n, rate, temp, fan, ops):
    # ops[i] is [type, l, r, x]. Return the answers of the type 3 operations.
    low = -10**18
    size = 4 * n
    best = [None] * size
    tag = [None] * size

    def apply(node, move):
        to0, to1, to2, add0, add1, add2 = move
        old0, old1, old2 = best[node]
        new = [low, low, low]
        if old0 + add0 > new[to0]:
            new[to0] = old0 + add0
        if old1 + add1 > new[to1]:
            new[to1] = old1 + add1
        if old2 + add2 > new[to2]:
            new[to2] = old2 + add2
        best[node] = new
        first = tag[node]
        if first is None:
            tag[node] = move
        else:
            a, b, c, x, y, z = first
            tag[node] = (move[a], move[b], move[c], x + move[3 + a], y + move[3 + b], z + move[3 + c])

    def push(node):
        if tag[node] is not None:
            apply(2 * node, tag[node])
            apply(2 * node + 1, tag[node])
            tag[node] = None

    def pull(node):
        a, b = best[2 * node], best[2 * node + 1]
        best[node] = [a[0] if a[0] > b[0] else b[0], a[1] if a[1] > b[1] else b[1], a[2] if a[2] > b[2] else b[2]]

    def build(node, lo, hi):
        if lo == hi:
            best[node] = [low, low, low]
            best[node][fan[lo - 1]] = temp[lo - 1]
            return
        mid = (lo + hi) // 2
        build(2 * node, lo, mid)
        build(2 * node + 1, mid + 1, hi)
        pull(node)

    def update(node, lo, hi, l, r, move):
        if l <= lo and hi <= r:
            apply(node, move)
            return
        push(node)
        mid = (lo + hi) // 2
        if l <= mid:
            update(2 * node, lo, mid, l, r, move)
        if r > mid:
            update(2 * node + 1, mid + 1, hi, l, r, move)
        pull(node)

    def ask(node, lo, hi, l, r):
        if l <= lo and hi <= r:
            return max(best[node])
        push(node)
        mid = (lo + hi) // 2
        if r <= mid:
            return ask(2 * node, lo, mid, l, r)
        if l > mid:
            return ask(2 * node + 1, mid + 1, hi, l, r)
        return max(ask(2 * node, lo, mid, l, r), ask(2 * node + 1, mid + 1, hi, l, r))

    build(1, 1, n)
    answers = []
    for kind, l, r, x in ops:
        if kind == 3:
            answers.append(ask(1, 1, n, l, r))  # viz: ask
            continue
        if kind == 1:
            move = (0, 1, 2, rate[0] * x, rate[1] * x, rate[2] * x)
        else:
            move = (x, x, x, 0, 0, 0)
        update(1, 1, n, l, r, move)  # viz: cover
    return answers


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    rate = [int(x) for x in data[2:5]]
    temp = [int(x) for x in data[5:n + 5]]
    fan = [int(x) for x in data[n + 5:2 * n + 5]]
    at = 2 * n + 5
    ops = []
    for _ in range(q):
        kind, l, r = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        x = 0
        if kind != 3:
            x = int(data[at])
            at += 1
        ops.append([kind, l, r, x])
    print("\n".join(map(str, hottest(n, rate, temp, fan, ops))))


main()
