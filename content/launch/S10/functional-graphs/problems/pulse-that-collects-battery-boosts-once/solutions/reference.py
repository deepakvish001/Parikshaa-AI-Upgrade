import sys


def run_pulses(n, to, w, b, ss, es):
    # to, w, b are for transformers 1..n. Return a (lines, stop) pair for every test (ss[t], es[t]).
    waiting = [0] * (n + 1)
    for i in range(1, n + 1):
        waiting[to[i]] += 1
    order = [i for i in range(1, n + 1) if waiting[i] == 0]
    for v in order:
        waiting[to[v]] -= 1
        if waiting[to[v]] == 0:
            order.append(to[v])
    loop_len = [0] * (n + 1)
    loop_cost = [0] * (n + 1)
    reach = [0] * (n + 1)
    for s in range(1, n + 1):
        if waiting[s] and not loop_len[s]:
            ring = [s]
            x = to[s]
            while x != s:
                ring.append(x)
                x = to[x]
            cost = sum(w[x] for x in ring)
            for x in ring:
                loop_len[x] = reach[x] = len(ring)
                loop_cost[x] = cost
    for v in reversed(order):
        up = to[v]
        reach[v] = reach[up] + 1
        loop_len[v] = loop_len[up]
        loop_cost[v] = loop_cost[up]
    nxt = [to]
    total = [[w[i] - b[i] for i in range(n + 1)]]
    peak = [total[0]]
    spend = [w]
    for j in range(1, n.bit_length()):
        p, t, m, c = nxt[-1], total[-1], peak[-1], spend[-1]
        nxt.append([p[x] for x in p])
        total.append([t[i] + t[p[i]] for i in range(n + 1)])
        peak.append([max(m[i], t[i] + m[p[i]]) for i in range(n + 1)])
        spend.append([c[i] + c[p[i]] for i in range(n + 1)])
    levels = len(nxt)
    answer = []
    for s, e in zip(ss, es):
        x, used, steps = s, 0, 0
        for j in range(levels - 1, -1, -1):
            if steps + (1 << j) <= reach[s] and used + peak[j][x] <= e:
                used += total[j][x]
                steps += 1 << j  # viz: jump
                x = nxt[j][x]
        if steps == reach[s]:
            left = e - used
            laps = left // loop_cost[s]  # viz: laps
            left -= laps * loop_cost[s]
            steps += laps * loop_len[s]
            for j in range(levels - 1, -1, -1):
                if spend[j][x] <= left:
                    left -= spend[j][x]
                    steps += 1 << j  # viz: walk
                    x = nxt[j][x]
        answer.append((steps, x))
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    to = [0] + data[2:n + 2]
    w = [0] + data[n + 2:2 * n + 2]
    b = [0] + data[2 * n + 2:3 * n + 2]
    for lines, stop in run_pulses(n, to, w, b, data[3 * n + 2::2], data[3 * n + 3::2]):
        print(lines, stop)


main()
