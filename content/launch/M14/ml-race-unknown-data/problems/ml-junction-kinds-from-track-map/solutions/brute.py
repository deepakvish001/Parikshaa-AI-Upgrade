import sys
import math


def soft(logs):
    top = max(logs)
    v = [math.exp(x - top) for x in logs]
    s = sum(v)
    return [x / s for x in v]


def junction_kinds(kinds, tracks, k):
    n = len(kinds)
    near = [[] for _ in range(n)]
    for a, b in tracks:
        near[a].append(b)
        near[b].append(a)
    sure = [[1.0 if c == kinds[i] else 0.0 for c in range(k)] for i in range(n)]
    belief = []
    for i in range(n):
        count = [0.0] * k
        for j in near[i]:
            for u in near[j]:
                if u != i and kinds[u] >= 0:
                    count[kinds[u]] += 1
        belief.append(sure[i] if kinds[i] >= 0 else soft(count))
    for _ in range(40):
        leads = [[1.0] * k for _ in range(k)]
        for a, b in tracks:
            for c in range(k):
                for e in range(k):
                    leads[c][e] += belief[a][c] * belief[b][e] + belief[b][c] * belief[a][e]
        total = [sum(row) for row in leads]
        logs = [[math.log(leads[c][e] / total[c] / total[e]) for e in range(k)] for c in range(k)]
        after = []
        for i in range(n):
            if kinds[i] >= 0:
                after.append(sure[i])
                continue
            v = soft([sum(sum(belief[j][e] * logs[c][e] for e in range(k)) for j in near[i]) for c in range(k)])
            after.append([(x + y) / 2 for x, y in zip(belief[i], v)])
        belief = after
    return [max(range(k), key=lambda c: b[c]) for b in belief]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at + 2]), int(data[at + 3])
        at += 5
        kinds = [int(x) for x in data[at:at + n]]
        m = int(data[at + n])
        at += n + 1
        tracks = [(int(data[at + 2 * i]), int(data[at + 2 * i + 1])) for i in range(m)]
        at += 2 * m
        got = junction_kinds(kinds, tracks, k)
        print(*[g for g, x in zip(got, kinds) if x < 0])


main()
