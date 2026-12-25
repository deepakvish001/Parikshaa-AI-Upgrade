import sys
from bisect import bisect_left


def cave_minutes(n, p, ops):
    # p[i] is the cave from which cave i was dug. ops[i] is {1, t, u, v, c} or {2, t, v, c}.
    # Return the answers in order.
    under, heavy = [1] * (n + 1), [0] * (n + 1)
    for v in range(n, 1, -1):
        under[p[v]] += under[v]
    for v in range(2, n + 1):
        if heavy[p[v]] == 0 or under[v] > under[heavy[p[v]]]:
            heavy[p[v]] = v
    top, pos, free, end = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    pos[1] = 1
    for v in range(1, n + 1):
        if v > 1 and heavy[p[v]] == v:
            top[v] = top[p[v]]
        else:
            top[v] = v
            if v > 1:
                pos[v] = free[p[v]]
                free[p[v]] += under[v]
        end[top[v]] = pos[v]  # the last place of the chain, in the end
        if heavy[v]:
            pos[heavy[v]] = pos[v] + 1
            free[v] = pos[v] + 1 + under[heavy[v]]
    starts = [[pos[v]] if top[v] == v else None for v in range(n + 1)]  # where the pieces of a chain start
    team = [0] * (n + 2)  # whose piece starts at this place
    news = [[] for _ in range(n + 1)]  # of a team: (1 won, -1 lost, 0 question; first place, last place, minute, question)

    def take(h, i, j, c, t):
        s = starts[h]
        a = bisect_left(s, i)
        if a == len(s) or s[a] != i:
            s.insert(a, i)
            team[i] = team[s[a - 1]]
        b = bisect_left(s, j + 1, a)
        if j < end[h] and (b == len(s) or s[b] != j + 1):
            s.insert(b, j + 1)
            team[j + 1] = team[s[b - 1]]
        for k in range(a, b):
            x = s[k]
            if team[x]:
                news[team[x]].append((-1, x, s[k + 1] - 1 if k + 1 < b else j, t, 0))
        del s[a + 1:b]
        team[i] = c
        news[c].append((1, i, j, t, 0))

    asked = 0
    for op in ops:
        if op[0] == 1:
            _, t, u, v, c = op
            while top[u] != top[v]:
                if top[u] < top[v]:
                    u, v = v, u
                take(top[u], pos[top[u]], pos[u], c, t)
                u = p[top[u]]
            if pos[u] > pos[v]:
                u, v = v, u
            take(top[u], pos[u], pos[v], c, t)  # viz: take
        else:
            _, t, v, c = op
            news[c].append((0, pos[v], pos[v] + under[v] - 1, t, asked))
            asked += 1  # viz: ask

    # A place that is held adds t * rate - paid. The arrays keep the steps of rate and paid from place to place, alone
    # and times the place, with the sums of blocks of 256: a change is quick, and a sum reads two short slices.
    rate, rate_at, paid, paid_at = [0] * (n + 257), [0] * (n + 257), [0] * (n + 257), [0] * (n + 257)
    size = (n >> 8) + 2
    big_rate, big_rate_at, big_paid, big_paid_at = [0] * size, [0] * size, [0] * size, [0] * size

    def put(i, s, t):
        rate[i] += s
        rate_at[i] += s * i
        paid[i] += s * t
        paid_at[i] += s * t * i
        i, k = i >> 8, i
        big_rate[i] += s
        big_rate_at[i] += s * k
        big_paid[i] += s * t
        big_paid_at[i] += s * t * k

    def up_to(k, t):
        b = (k + 1) >> 8
        a = b << 8
        r = sum(big_rate[:b]) + sum(rate[a:k + 1])
        ra = sum(big_rate_at[:b]) + sum(rate_at[a:k + 1])
        d = sum(big_paid[:b]) + sum(paid[a:k + 1])
        da = sum(big_paid_at[:b]) + sum(paid_at[a:k + 1])
        return t * ((k + 1) * r - ra) - ((k + 1) * d - da)

    result = [0] * asked
    for c in range(1, n + 1):
        for s, i, j, t, who in news[c]:
            if s:
                put(i, s, t)
                put(j + 1, -s, t)
            else:
                result[who] = up_to(j, t) - up_to(i - 1, t)  # viz: solve
        for s, i, j, t, who in news[c]:  # clean the arrays for the next team
            if s:
                put(i, -s, t)
                put(j + 1, s, t)
    return result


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
    print("\n".join(map(str, cave_minutes(n, p, ops))))


main()
