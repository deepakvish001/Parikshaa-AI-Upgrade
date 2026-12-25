import sys
from bisect import bisect_right


def puffs_arrived(n, p, w, ops):
    # p[i] is the cave above cave i, w[i] the minutes a puff needs between them. ops[i] is {1, t, v}, {2, t, v} or {3, t, v}.
    # Return the answers of the lines of kind 3, in order.
    joined = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        joined[v].append((p[v], w[v]))
        joined[p[v]].append((v, w[v]))
    sources = [[] for _ in range(n + 1)]  # 2 * minute, plus 1 when a leak is sealed
    asks = [[] for _ in range(n + 1)]
    puffs = [0] * len(ops)
    for number, (kind, t, v) in enumerate(ops):
        if kind == 3:
            asks[v].append((t, number))
        else:
            sources[v].append(2 * t + kind - 1)
        seen = number  # viz: read

    def settle(caves, sign):
        # adds sign * (puffs from the sources in these caves to the questions in them), all ways through the centre
        wanted = [(v, d) for v, d in caves if asks[v]]
        if not wanted:
            return
        keys = [s + 2 * d for v, d in caves for s in sources[v]]
        if not keys:
            return
        keys.sort()
        count, minutes = [0], [0]
        for key in keys:
            if key & 1:
                count.append(count[-1] - 1)
                minutes.append(minutes[-1] - (key >> 1))
            else:
                count.append(count[-1] + 1)
                minutes.append(minutes[-1] + (key >> 1))
        for v, d in wanted:
            for t, number in asks[v]:
                k = bisect_right(keys, 2 * (t - d) + 1)
                puffs[number] += sign * (count[k] * (t - d) - minutes[k])

    gone = [False] * (n + 1)
    above, part = [0] * (n + 1), [0] * (n + 1)
    starts = [1]
    while starts:
        s = starts.pop()
        above[s] = 0
        order = [s]
        for v in order:
            part[v] = 1
            for u, _ in joined[v]:
                if u != above[v] and not gone[u]:
                    above[u] = v
                    order.append(u)
        for v in reversed(order):
            part[above[v]] += part[v]
        # the deepest cave with at least half of the caves below it is a centre
        centre = next(v for v in reversed(order) if 2 * part[v] >= len(order))
        gone[centre] = True
        everything = [(centre, 0)]
        for first, d in joined[centre]:
            if gone[first]:
                continue
            starts.append(first)
            above[first] = centre
            side = [(first, d)]
            for v, d in side:
                for u, more in joined[v]:
                    if u != above[v] and not gone[u]:
                        above[u] = v
                        side.append((u, d + more))
            settle(side, -1)
            everything += side
        settle(everything, 1)
    answers = []
    for op, number_of_puffs in zip(ops, puffs):
        if op[0] == 3:
            answers.append(number_of_puffs)  # viz: ask
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    p = [0, 0] + data[2:n + 1]
    at = n + 1
    w = [0, 0] + data[at:at + n - 1]
    at += n - 1
    need = (0, 3, 3, 3)  # how many numbers a line of each kind has
    ops = []
    for _ in range(q):
        ops.append(data[at:at + need[data[at]]])
        at += need[data[at]]
    print("\n".join(map(str, puffs_arrived(n, p, w, ops))))


main()
