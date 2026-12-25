import sys


def gauge_turns(n, p, a, ops):
    # p[i] is the cave from which cave i was dug, a[i] the gas level of cave i. ops[i] is {1, v, y} or {2, u, v, h}.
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
    # of a block: its maximum; turns in the lower half when the walk comes down through the upper half first;
    # turns in the upper half when the walk comes up through the lower half first
    high, down, up = [-1] * cells, [0] * cells, [0] * cells
    needle = turns = 0

    def count_down(b, x, size, h):
        # turns on the way down through block x when the needle starts at h
        found = 0
        while x < size:
            if high[b + 2 * x] > h:
                found += down[b + x]
                x = 2 * x
            else:
                x = 2 * x + 1
        return found + (high[b + x] > h)

    def count_up(b, x, size, h):
        found = 0
        while x < size:
            if high[b + 2 * x + 1] > h:
                found += up[b + x]
                x = 2 * x + 1
            else:
                x = 2 * x
        return found + (high[b + x] > h)

    def refresh(b, x, size):
        near, far = high[b + 2 * x], high[b + 2 * x + 1]
        high[b + x] = near if near > far else far
        down[b + x] = count_down(b, 2 * x + 1, size, near - 1) if far >= near else 0
        up[b + x] = count_up(b, 2 * x, size, far) if near > far else 0

    def walk(b, x, size, lo, hi, i, j, upwards):
        # passes the places i..j that lie in block x (places lo..hi)
        nonlocal needle, turns
        if j < lo or hi < i or high[b + x] <= needle:
            return
        if i <= lo and hi <= j:
            turns += (count_up if upwards else count_down)(b, x, size, needle)
            needle = high[b + x]
            return
        mid = (lo + hi) // 2
        if upwards:
            walk(b, 2 * x + 1, size, mid + 1, hi, i, j, True)
            walk(b, 2 * x, size, lo, mid, i, j, True)
        else:
            walk(b, 2 * x, size, lo, mid, i, j, False)
            walk(b, 2 * x + 1, size, mid + 1, hi, i, j, False)

    for v in range(1, n + 1):
        high[base[top[v]] + width[top[v]] + place[v]] = a[v]
    for v in range(1, n + 1):
        if top[v] == v:
            for x in range(width[v] - 1, 0, -1):
                refresh(base[v], x, width[v])
    answers = []
    for op in ops:
        if op[0] == 1:
            head = top[op[1]]
            b, size = base[head], width[head]
            x = size + place[op[1]]
            high[b + x] = op[2]
            while x > 1:
                x >>= 1
                refresh(b, x, size)
            changed = op[1]  # viz: change
        else:
            u, v = op[1], op[2]
            needle, turns = op[3], 0
            later = []  # the pieces of the way down, from v upwards
            while top[u] != top[v]:
                if top[u] > top[v]:
                    walk(base[top[u]], 1, width[top[u]], 0, width[top[u]] - 1, 0, place[u], True)
                    u = p[top[u]]
                else:
                    later.append((top[v], 0, place[v]))
                    v = p[top[v]]
            if place[u] >= place[v]:
                walk(base[top[u]], 1, width[top[u]], 0, width[top[u]] - 1, place[v], place[u], True)
            else:
                later.append((top[u], place[u], place[v]))
            for head, i, j in reversed(later):
                walk(base[head], 1, width[head], 0, width[head] - 1, i, j, False)
            answers.append(turns)  # viz: ask
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    p = [0, 0] + data[2:n + 1]
    at = n + 1
    a = [0] + data[at:at + n]
    at += n
    need = (0, 3, 4)  # how many numbers a line of each kind has
    ops = []
    for _ in range(q):
        ops.append(data[at:at + need[data[at]]])
        at += need[data[at]]
    print("\n".join(map(str, gauge_turns(n, p, a, ops))))


main()
