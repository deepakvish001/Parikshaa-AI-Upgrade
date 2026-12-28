import sys
import math


def move(kind, K, beta, a, b):
    hit = 1.0 / K if kind == "mix" else (1.0 if b == K - 1 else 0.0)
    return beta * hit + (1.0 - beta if a == b else 0.0)


def back(kind, K, betas, t, i, worn):
    # the chances of the code before step t, or None if this clean code is impossible
    if kind == "blank" and i == K - 1:
        return None
    now = [1.0 if j == i else 0.0 for j in range(K)]
    for beta in betas[:t - 1]:
        now = [sum(now[a] * move(kind, K, beta, a, b) for a in range(K)) for b in range(K)]
    joint = [now[j] * move(kind, K, betas[t - 1], j, worn) for j in range(K)]
    total = sum(joint)
    return [v / total for v in joint] if total > 0 else None


def main():
    lines = [s.split() for s in sys.stdin.read().split("\n") if s.strip()]
    at = 1
    for _ in range(int(lines[0][0])):
        kind, K, n = lines[at][0], int(lines[at][1]), int(lines[at][3])
        betas = [float(v) for v in lines[at + 1]]
        for row in lines[at + 2:at + 2 + n]:
            t, clean, worn = (int(v) for v in row[:3])
            scores = [float(v) for v in row[3:]]
            q = [back(kind, K, betas, t, i, worn) for i in range(K)]
            left = [i for i in range(K) if q[i] is not None]
            top = max(scores[i] for i in left)
            whole = sum(math.exp(scores[i] - top) for i in left)
            p, loss = [], 0.0
            for j in range(K):
                parts = [(scores[i], q[i][j]) for i in left if q[i][j] > 0]
                if not parts:
                    p.append(0.0)
                    continue
                high = max(s for s, _ in parts)
                # p(j) = exp(high - top) * share
                share = sum(math.exp(s - high) * v for s, v in parts) / whole
                p.append(math.exp(high - top) * share)
                if q[clean][j] > 0:
                    loss += q[clean][j] * (math.log(q[clean][j]) - (high - top) - math.log(share))
            print(" ".join("%.6f" % v for v in p + [loss]))
        at += 2 + n


main()
