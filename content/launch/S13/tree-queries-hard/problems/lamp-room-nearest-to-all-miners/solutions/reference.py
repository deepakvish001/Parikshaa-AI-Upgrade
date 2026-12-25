import sys


def lamp_room(n, p, ops):
    # p[i] is the cave from which cave i was dug. ops[i] is one line: {1, u, v, x}, {2, v, x} or {3}.
    # Return the answers of the lines of kind 3, in order.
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
    cave_at = [0] * (n + 1)
    for v in range(1, n + 1):
        cave_at[first[v]] = v
    steps, shifts = [0] * (n + 2), [0] * (n + 2)  # prefix(i) = i * (sum of steps) - (sum of shifts)
    jump = 1 << (n.bit_length() - 1)
    total = 0

    def add_block(i, j, x):
        # x miners in each of the caves number i..j of the order
        minus = x * (i - 1)
        while i <= n:
            steps[i] += x
            shifts[i] += minus
            i += i & -i
        j += 1
        minus = x * (j - 1)
        while j <= n:
            steps[j] -= x
            shifts[j] -= minus
            j += j & -j

    def prefix(i):
        a = b = 0
        k = i
        while k > 0:
            a += steps[k]
            b += shifts[k]
            k &= k - 1
        return a * i - b

    answers = []
    for op in ops:
        if op[0] == 1:
            u, v, x = op[1], op[2], op[3]
            while top[u] != top[v]:
                if top[u] < top[v]:
                    u, v = v, u
                add_block(first[top[u]], first[u], x)
                total += x * (first[u] - first[top[u]] + 1)
                u = p[top[u]]
            i, j = min(first[u], first[v]), max(first[u], first[v])
            add_block(i, j, x)
            total += x * (j - i + 1)  # viz: route
        elif op[0] == 2:
            v, x = op[1], op[2]
            add_block(first[v], first[v] + under[v] - 1, x)
            total += x * under[v]  # viz: part
        else:
            # the first number whose prefix holds more than half of the miners
            at = a = b = 0
            step = jump
            while step > 0:
                to = at + step
                if to <= n and 2 * ((a + steps[to]) * to - b - shifts[to]) <= total:
                    at, a, b = to, a + steps[to], b + shifts[to]
                step >>= 1
            room = 1
            if total > 0:
                v = cave_at[at + 1]
                while 2 * (prefix(first[top[v]] + under[top[v]] - 1) - prefix(first[top[v]] - 1)) <= total:
                    v = p[top[v]]
                lo, hi = first[top[v]], first[v]
                while lo < hi:
                    mid = (lo + hi + 1) // 2
                    if 2 * (prefix(mid + under[cave_at[mid]] - 1) - prefix(mid - 1)) > total:
                        lo = mid
                    else:
                        hi = mid - 1
                room = cave_at[lo]
            answers.append(room)  # viz: ask
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    p = [0, 0] + data[2:n + 1]
    at = n + 1
    need = (0, 4, 3, 1)  # how many numbers a line of each kind has
    ops = []
    for _ in range(q):
        ops.append(data[at:at + need[data[at]]])
        at += need[data[at]]
    print("\n".join(map(str, lamp_room(n, p, ops))))


main()
