import sys


def earliest_meeting(n, p, a, ops):
    # p[i] is the cave from which cave i was dug, a[i] the starting delay of crew i. ops[i] is {1, i, y} or {2, l, r}.
    # Return the answers of the lines of kind 2, in order.
    under, heavy = [1] * (n + 1), [0] * (n + 1)
    under[0] = 0
    for v in range(n, 1, -1):
        under[p[v]] += under[v]
    for v in range(2, n + 1):
        if heavy[p[v]] == 0 or under[v] > under[heavy[p[v]]]:
            heavy[p[v]] = v
    top, first, free = list(range(n + 1)), [1] * (n + 1), [0] * (n + 1)
    for v in range(1, n + 1):
        if v > 1 and heavy[p[v]] == v:
            top[v], first[v] = top[p[v]], first[p[v]] + 1
        elif v > 1:
            first[v] = free[p[v]]
            free[p[v]] += under[v]
        free[v] = first[v] + 1 + under[heavy[v]]
    depth, row = [0] * (n + 1), [0] * (n + 1)
    for v in range(2, n + 1):
        depth[v] = depth[p[v]] + 1
    for v in range(1, n + 1):
        row[first[v]] = depth[p[v]]
    # lowest[k][i]: the least depth of a parent among 2^k caves of the walk order from number i on
    lowest = [row]
    while 2 << (len(lowest) - 1) <= n:
        old, half = lowest[-1], 1 << (len(lowest) - 1)
        lowest.append(list(map(min, old, old[half:])))
    key = [a[v] + depth[v] for v in range(n + 1)]

    def join(s, t):
        # the farthest pair of two blocks together, as (delay + distance + delay, crew, crew)
        if s is None or t is None:
            return s or t
        best = s if s[0] >= t[0] else t
        far = best[0]
        for i in s[1:] if s[1] != s[2] else s[1:2]:
            here, at = key[i], first[i]
            for j in t[1:] if t[1] != t[2] else t[1:2]:
                x, y = at, first[j]
                if x > y:
                    x, y = y, x
                k = (y - x).bit_length() - 1
                table = lowest[k]
                meet, other = table[x + 1], table[y + 1 - (1 << k)]
                if other < meet:
                    meet = other
                length = here + key[j] - 2 * meet
                if length > far:
                    far, best = length, (length, i, j)
        return best

    width = 1
    while width < n + 1:
        width *= 2
    block = [None] * (2 * width)
    for i in range(1, n + 1):
        block[width + i] = (2 * a[i], i, i)
    for x in range(width - 1, 0, -1):
        block[x] = join(block[2 * x], block[2 * x + 1])
    answers = []
    for op in ops:
        if op[0] == 1:
            i = op[1]
            key[i] = op[2] + depth[i]
            x = width + i
            block[x] = (2 * op[2], i, i)
            while x > 1:
                x >>= 1
                block[x] = join(block[2 * x], block[2 * x + 1])
            far = block[1]  # viz: change
        else:
            far = None
            l, r = width + op[1], width + op[2] + 1
            while l < r:
                if l & 1:
                    far = join(far, block[l])
                    l += 1
                if r & 1:
                    r -= 1
                    far = join(far, block[r])
                l >>= 1
                r >>= 1
            answers.append((far[0] + 1) // 2)  # viz: ask
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    p = [0, 0] + data[2:n + 1]
    at = n + 1
    a = [0] + data[at:at + n]
    at += n
    need = (0, 3, 3)  # how many numbers a line of each kind has
    ops = []
    for _ in range(q):
        ops.append(data[at:at + need[data[at]]])
        at += need[data[at]]
    print("\n".join(map(str, earliest_meeting(n, p, a, ops))))


main()
