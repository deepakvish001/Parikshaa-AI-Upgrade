import sys


def hottest_on_route(n, p, ops):
    # p[i] is the cave from which cave i was dug. ops[i] is {1, v, r} or {2, u, v}, at minute i + 1.
    # Return the answers in order.
    under, heavy = [1] * (n + 1), [0] * (n + 1)
    for v in range(n, 1, -1):
        under[p[v]] += under[v]
    for v in range(2, n + 1):
        if heavy[p[v]] == 0 or under[v] > under[heavy[p[v]]]:
            heavy[p[v]] = v
    # The chain of head h with s caves has its own tree: the nodes 1..2s-1 are at first[h] + 1 and so on, and
    # the cave at depth d of the chain is the leaf s + d.
    top, depth, first, size = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    never = 10 ** 9
    winner, alarm = [0] * (2 * n + 2), [never] * (2 * n + 2)
    at = 0
    for h in range(1, n + 1):
        if top[h] == 0:
            chain = []
            v = h
            while v:
                top[v], depth[v] = h, len(chain)
                chain.append(v)
                v = heavy[v]
            s = len(chain)
            first[h], size[h] = at, s
            winner[at + s:at + 2 * s] = chain
            for i in range(s - 1, 0, -1):
                winner[at + i] = winner[at + 2 * i]
            at += 2 * s
    start, speed = [0] * (n + 1), [0] * (n + 1)  # the heat at minute t is start + speed * t

    def play(o, i, now):
        # the match at node i between the winners of its two halves
        j = o + 2 * i
        x, y = winner[j], winner[j + 1]
        lead = start[x] + speed[x] * now - start[y] - speed[y] * now
        if lead < 0 or lead == 0 and speed[y] > speed[x]:
            x, y, lead = y, x, -lead
        soon = min(alarm[j], alarm[j + 1])
        if speed[y] > speed[x]:
            turn = now + lead // (speed[y] - speed[x]) + 1  # the first minute at which y is hotter
            if turn < soon:
                soon = turn
        winner[o + i], alarm[o + i] = x, soon

    def repair(o, i, now):
        if alarm[o + 2 * i] <= now:
            repair(o, 2 * i, now)
        if alarm[o + 2 * i + 1] <= now:
            repair(o, 2 * i + 1, now)
        play(o, i, now)

    def hottest(h, i, j, now):
        # the largest heat at the depths i..j of the chain of h
        o, s = first[h], size[h]
        i += s
        j += s + 1
        best = None
        while i < j:
            if i & 1:
                if alarm[o + i] <= now:
                    repair(o, i, now)
                x = winner[o + i]
                x = start[x] + speed[x] * now
                if best is None or x > best:
                    best = x
                i += 1
            if j & 1:
                j -= 1
                if alarm[o + j] <= now:
                    repair(o, j, now)
                x = winner[o + j]
                x = start[x] + speed[x] * now
                if best is None or x > best:
                    best = x
            i >>= 1
            j >>= 1
        return best

    answers = []
    now = 0
    for op in ops:
        now += 1
        kind, u, v = op
        if kind == 1:
            start[u] += (speed[u] - v) * now
            speed[u] = v  # viz: change
            o, i = first[top[u]], (size[top[u]] + depth[u]) >> 1
            while i:
                play(o, i, now)
                i >>= 1
        else:
            best = None
            while top[u] != top[v]:
                if top[u] < top[v]:
                    u, v = v, u
                x = hottest(top[u], 0, depth[u], now)
                if best is None or x > best:
                    best = x
                u = p[top[u]]
            x = hottest(top[u], min(depth[u], depth[v]), max(depth[u], depth[v]), now)
            answers.append(x if best is None or x > best else best)  # viz: ask
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    p = [0, 0] + data[2:n + 1]
    rest = data[n + 1:]
    ops = [rest[3 * i:3 * i + 3] for i in range(q)]
    print("\n".join(map(str, hottest_on_route(n, p, ops))))


main()
