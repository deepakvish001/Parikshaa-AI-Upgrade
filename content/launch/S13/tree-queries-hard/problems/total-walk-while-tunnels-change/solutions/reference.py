import sys


def total_walk(n, p, w, ops):
    # p[i] is the cave above cave i, w[i] the starting length of the tunnel between them. ops[i] is {1, v, x}, {2, v, y} or {3, v}.
    # Return the answers of the lines of kind 3, in order.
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
    # of a block of a chain: miners that join there, its length, sum of the metres of these miners inside the block
    men, metres, ways = [0] * cells, [0] * cells, [0] * cells
    for v in range(2, n + 1):
        metres[base[top[v]] + width[top[v]] + place[v]] = w[v]
    for v in range(1, n + 1):
        if top[v] == v:
            for x in range(width[v] - 1, 0, -1):
                metres[base[v] + x] = metres[base[v] + 2 * x] + metres[base[v] + 2 * x + 1]
    crowd = everyone = 0  # all miners, and the sum of their ways from cave 1

    def refresh(v):
        # leaf v has changed: compute its ways and all blocks above it again; returns the growth of the chain's sum
        b, x = base[top[v]], width[top[v]] + place[v]
        old = ways[b + 1]
        ways[b + x] = men[b + x] * metres[b + x]
        x >>= 1
        while x > 0:
            l = b + 2 * x
            men[b + x] = men[l] + men[l + 1]
            metres[b + x] = metres[l] + metres[l + 1]
            ways[b + x] = ways[l] + ways[l + 1] + metres[l] * men[l + 1]
            x >>= 1
        return ways[b + 1] - old

    answers = []
    for op in ops:
        v = op[1]
        if op[0] == 1:
            crowd += op[2]
            while v > 0:
                men[base[top[v]] + width[top[v]] + place[v]] += op[2]
                everyone += refresh(v)
                v = p[top[v]]
            asked = False  # viz: men
        elif op[0] == 2:
            metres[base[top[v]] + width[top[v]] + place[v]] = op[2]
            everyone += refresh(v)
            asked = False  # viz: tunnel
        else:
            way = shared = 0
            while v > 0:
                b, x = base[top[v]], width[top[v]] + place[v]
                here, long_, inside, below = men[b + x], metres[b + x], ways[b + x], 0
                while x > 1:
                    if x & 1:
                        l = b + x - 1
                        inside += ways[l] + metres[l] * here
                        here += men[l]
                        long_ += metres[l]
                    else:
                        below += men[b + x + 1]
                    x >>= 1
                shared += inside + long_ * below
                way += long_
                v = p[top[v]]
            answers.append(crowd * way + everyone - 2 * shared)  # viz: ask
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    p = [0, 0] + data[2:n + 1]
    at = n + 1
    w = [0, 0] + data[at:at + n - 1]
    at += n - 1
    need = (0, 3, 3, 2)  # how many numbers a line of each kind has
    ops = []
    for _ in range(q):
        ops.append(data[at:at + need[data[at]]])
        at += need[data[at]]
    print("\n".join(map(str, total_walk(n, p, w, ops))))


main()
