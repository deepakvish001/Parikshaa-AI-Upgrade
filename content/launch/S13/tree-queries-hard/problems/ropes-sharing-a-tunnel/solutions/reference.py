import sys


def ropes_met(n, p, ops):
    # p[i] is the cave from which cave i was dug. ops[i] is {1, u, v}, {2, i} or {3, u, v}.
    # Return the answers in order.
    under, heavy = [1] * (n + 1), [0] * (n + 1)
    for v in range(n, 1, -1):
        under[p[v]] += under[v]
    for v in range(2, n + 1):
        if heavy[p[v]] == 0 or under[v] > under[heavy[p[v]]]:
            heavy[p[v]] = v
    top, pos, places = [0] * (n + 1), [0] * (n + 1), 0
    for h in range(1, n + 1):
        if top[h] == 0:
            v = h
            while v:
                places += 1
                top[v], pos[v] = h, places
                v = heavy[v]
    starts, stops = [0] * (n + 1), [0] * (n + 1)  # Fenwick trees: where the pieces of ropes begin and end
    bend = [0] * (n + 1)  # of a head: the ropes that go on upwards after its tunnel
    turn = {}  # of two caves dug from one cave: the ropes that go up from one and down to the other

    def cut(x, l):
        # the pieces and the bends on the way up from x to l, and the last cave before l
        pieces, bends, last = [], [], 0
        while top[x] != top[l]:
            last = top[x]
            pieces.append((pos[last], pos[x]))
            x = p[last]
            if x != l:
                bends.append(last)
        if x != l:
            pieces.append((pos[l] + 1, pos[x]))
            last = heavy[l]
        return pieces, bends, last

    def route(u, v):
        a, b = u, v
        while top[a] != top[b]:
            if top[a] > top[b]:
                a = p[top[a]]
            else:
                b = p[top[b]]
        l = a if pos[a] < pos[b] else b
        one, two = cut(u, l), cut(v, l)
        key = min(one[2], two[2]) * (n + 1) + max(one[2], two[2]) if one[2] and two[2] else 0
        return one[0] + two[0], one[1] + two[1], key

    def lay(way, s):
        pieces, bends, key = way
        for i, j in pieces:
            while i <= n:
                starts[i] += s
                i += i & -i
            while j <= n:
                stops[j] += s
                j += j & -j
        for h in bends:
            bend[h] += s
        if key:
            turn[key] = turn.get(key, 0) + s

    ropes, answers = {}, []
    for t, op in enumerate(ops, 1):
        if op[0] == 1:
            ropes[t] = route(op[1], op[2])
            lay(ropes[t], 1)  # viz: rope
        elif op[0] == 2:
            lay(ropes.pop(op[1]), -1)  # viz: off
        else:
            pieces, bends, key = route(op[1], op[2])
            met = -turn.get(key, 0)
            for i, j in pieces:
                i -= 1
                while j:
                    met += starts[j]
                    j &= j - 1
                while i:
                    met -= stops[i]
                    i &= i - 1
            for h in bends:
                met -= bend[h]
            answers.append(met)  # viz: ask
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    p = [0, 0] + data[2:n + 1]
    at = n + 1
    need = (0, 3, 2, 3)  # how many numbers a line of each kind has
    ops = []
    for _ in range(q):
        ops.append(data[at:at + need[data[at]]])
        at += need[data[at]]
    print("\n".join(map(str, ropes_met(n, p, ops))))


main()
