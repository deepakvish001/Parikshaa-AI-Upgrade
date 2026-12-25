import sys


def smoke_stops(n, p, a, ops):
    # p[i] is the cave from which cave i was dug, a[i] its pull at the start. ops[i] is {1, u, v, x}, {2, v, x} or {3, v}.
    # Return the answers in order.
    under, heavy, many = [1] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    for v in range(n, 1, -1):
        under[p[v]] += under[v]
    for v in range(2, n + 1):
        if heavy[p[v]] == 0 or under[v] > under[heavy[p[v]]]:
            heavy[p[v]] = v
    top, place, length, seat = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    for v in range(1, n + 1):
        if v > 1 and heavy[p[v]] == v:
            top[v], place[v] = top[p[v]], place[p[v]] + 1
        else:
            top[v] = v
            seat[v] = many[p[v]]
            many[p[v]] += 1
        length[top[v]] += 1
    many[0] = 0
    base, width, side, cells, seats = [0] * (n + 1), [1] * (n + 1), [0] * (n + 1), 0, 0
    for v in range(1, n + 1):
        side[v] = seats
        seats += 2 * many[v]
        if top[v] == v:
            while width[v] < length[v]:
                width[v] *= 2
            base[v] = cells
            cells += 2 * width[v]
    # a key is pull * step - number, so a larger key is the cave that the smoke prefers
    step, far = n + 1, 10 ** 18
    win = [0] * (seats + 2)  # contests of the side caves; the winner of cave v is at side[v] + 1
    lead, extra = [far] * cells, [0] * cells  # smallest lead of a block; what was added to a whole block
    lane = [0] * cells
    for v in range(2, n + 1):
        if top[v] == v:
            win[side[p[v]] + many[p[v]] + seat[v]] = a[v] * step - v
    for v in range(1, n + 1):
        s = side[v]
        for i in range(many[v] - 1, 0, -1):
            win[s + i] = max(win[s + 2 * i], win[s + 2 * i + 1])
        x = base[top[v]] + width[top[v]] + place[v]
        lane[x] = v
        if heavy[v] == 0:
            lead[x] = -far  # the smoke stops here at the latest
        elif many[v]:
            lead[x] = a[heavy[v]] * step - heavy[v] - win[s + 1]
    for v in range(1, n + 1):
        if top[v] == v:
            b = base[v]
            for x in range(width[v] - 1, 0, -1):
                lead[b + x] = min(lead[b + 2 * x], lead[b + 2 * x + 1])

    def add_lead(h, i, j, x):
        # the leads at the places i..j of the chain with head h grow by x
        b, l, r = base[h], width[h] + i, width[h] + j
        lo, hi = l >> 1, r >> 1
        while l <= r:
            if l & 1:
                lead[b + l] += x
                extra[b + l] += x
                l += 1
            if not r & 1:
                lead[b + r] += x
                extra[b + r] += x
                r -= 1
            l >>= 1
            r >>= 1
        while lo:
            near, other = lead[b + 2 * lo], lead[b + 2 * lo + 1]
            lead[b + lo] = (near if near < other else other) + extra[b + lo]
            if hi != lo:
                near, other = lead[b + 2 * hi], lead[b + 2 * hi + 1]
                lead[b + hi] = (near if near < other else other) + extra[b + hi]
            lo >>= 1
            hi >>= 1

    def change_side(c, x):
        # the key of the side cave c grows by x
        v = p[c]
        s, i = side[v], many[v] + seat[c]
        before = win[s + 1]
        win[s + i] += x
        i >>= 1
        while i:
            one, two = win[s + 2 * i], win[s + 2 * i + 1]
            win[s + i] = one if one > two else two
            i >>= 1
        if win[s + 1] != before:
            add_lead(top[v], place[v], place[v], before - win[s + 1])

    def change(h, i, j, x):
        # all keys at the places i..j of the chain with head h grow by x
        start = i - 1 if i > 0 else 0
        if start < j:
            add_lead(h, start, j - 1, x)
        if i == 0 and h != 1:
            change_side(h, x)

    def stop_of(v):
        while True:
            b, size = base[top[v]], width[top[v]]
            x = size + place[v]
            above, y = 0, x >> 1  # what was added to the blocks around block x
            while y:
                above += extra[b + y]
                y >>= 1
            while lead[b + x] + above >= 0:  # go right to a block with a negative lead
                while x & 1:
                    x >>= 1
                    above -= extra[b + x]
                x += 1
            while x < size:  # and to its first cave with a negative lead
                above += extra[b + x]
                x *= 2
                if lead[b + x] + above >= 0:
                    x += 1
            v = lane[b + x]
            if heavy[v] == 0:
                return v
            v = -win[side[v] + 1] % step

    answers = []
    for op in ops:
        if op[0] == 1:
            u, v, x = op[1], op[2], op[3] * step
            while top[u] != top[v]:
                if top[u] < top[v]:
                    u, v = v, u
                change(top[u], 0, place[u], x)
                u = p[top[u]]
            if place[u] > place[v]:
                u, v = v, u
            change(top[u], place[u], place[v], x)  # viz: route
        elif op[0] == 2:
            v = op[1]
            change(top[v], place[v], place[v], op[2] * step)  # viz: part
        else:
            answers.append(stop_of(op[1]))  # viz: ask
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    p = [0, 0] + data[2:n + 1]
    at = n + 1
    a = [0] + data[at:at + n]
    at += n
    need = (0, 4, 3, 2)  # how many numbers a line of each kind has
    ops = []
    for _ in range(q):
        ops.append(data[at:at + need[data[at]]])
        at += need[data[at]]
    print("\n".join(map(str, smoke_stops(n, p, a, ops))))


main()
