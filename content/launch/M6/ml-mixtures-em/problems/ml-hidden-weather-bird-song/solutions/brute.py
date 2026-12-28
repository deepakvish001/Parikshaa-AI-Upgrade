import sys
import math


def night_scores(starts, trans, emits, sounds):
    logs = []
    for start, move, emit in zip(starts, trans, emits):
        S = len(start)
        whole = lambda x: int(round(x * 10000))
        total = [whole(x) for x in start]
        power = 1
        for minute, o in enumerate(sounds):
            if minute:
                total = [sum(total[i] * whole(move[i][j]) for i in range(S)) for j in range(S)]
                power += 1
            if o >= 0:
                total = [total[i] * whole(emit[i][o]) for i in range(S)]
                power += 1
        p = sum(total)
        logs.append(math.log(p) - power * math.log(10000) if p else -math.inf)
    top = max(logs)
    if top == -math.inf:
        return logs, -1
    return logs, [i for i, v in enumerate(logs) if v >= top - 1e-6][0]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        K, S, M, n = [int(x) for x in data[at:at + 4]]
        at += 4
        starts, trans, emits = [], [], []
        for _ in range(K):
            v = [float(x) for x in data[at:at + S * (1 + S + M)]]
            at += len(v)
            starts.append(v[:S])
            trans.append([v[S + i * S:S + i * S + S] for i in range(S)])
            emits.append([v[S + S * S + i * M:S + S * S + i * M + M] for i in range(S)])
        sounds = [int(x) for x in data[at:at + n]]
        at += n
        logs, best = night_scores(starts, trans, emits, sounds)
        print(" ".join("impossible" if v == -math.inf else "%.6f" % v for v in logs), best)


main()
