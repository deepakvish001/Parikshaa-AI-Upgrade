import sys
from itertools import product


def look_back(start, trans, emit, sold, seen, ask):
    S, n = len(start), len(sold)
    whole = 0.0
    at_hour = [[0.0] * S for _ in range(n)]
    moves = [[0.0] * S for _ in range(S)]
    for z in product(*[range(S) if s < 0 else [s] for s in seen]):
        w = start[z[0]]
        for a, b in zip(z, z[1:]):
            w *= trans[a][b]
        for i, o in zip(z, sold):
            w *= emit[i][o]
        whole += w
        for t, i in enumerate(z):
            at_hour[t][i] += w
        for a, b in zip(z, z[1:]):
            moves[a][b] += w
    return [[w / whole for w in at_hour[t]] for t in ask], [[w / whole for w in r] for r in moves]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, M, n, q = [int(x) for x in data[at:at + 4]]
        at += 4
        v = [float(x) for x in data[at:at + S * (1 + S + M)]]
        at += len(v)
        start = v[:S]
        trans = [v[S + i * S:S + i * S + S] for i in range(S)]
        emit = [v[S + S * S + i * M:S + S * S + i * M + M] for i in range(S)]
        rest = [int(x) for x in data[at:at + 2 * n + q]]
        at += len(rest)
        spot, moves = look_back(start, trans, emit, rest[:n], rest[n:2 * n], rest[2 * n:])
        for row in spot + moves:
            print(" ".join("%.6f" % x for x in row))


main()
