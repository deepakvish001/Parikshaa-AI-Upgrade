import sys


def moves(passages, i, have, arrived):
    if i == len(passages):
        yield tuple(a + b for a, b in zip(have, arrived))
        return
    u, v, c = passages[i]
    for x in range(min(c, have[u - 1]) + 1):
        have[u - 1] -= x
        arrived[v - 1] += x
        yield from moves(passages, i + 1, have, arrived)
        arrived[v - 1] -= x
        have[u - 1] += x


data = list(map(int, sys.stdin.read().split()))
n, m, k = data[:3]
passages = [data[3 + 3 * i:6 + 3 * i] for i in range(m)]
start = (k,) + (0,) * (n - 1)
seen = {start}
layer = [start]
minute = 0
answer = -1
while layer and answer < 0:
    minute += 1
    fresh = []
    for state in layer:
        for after in moves(passages, 0, list(state), [0] * n):
            if after not in seen:
                seen.add(after)
                fresh.append(after)
                if after[n - 1] == k:
                    answer = minute
    layer = fresh
print(answer)
