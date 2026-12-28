import sys
import math


def log_soft(row):
    top = max(row)
    total = math.log(sum(math.exp(v - top) for v in row))
    return [v - top - total for v in row]


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        head = rows[at].split()
        T, B, K = int(head[0]), int(head[1]), int(head[2])
        gamma, top_rho, top_c = float(head[3]), float(head[4]), float(head[5])
        at += 1
        blocks = []
        for _ in range(6):
            blocks.append([[float(v) for v in rows[at + s].split()] for s in range(T)])
            at += T
        target, actor, act, rew, done, val = blocks
        val = val + [[float(v) for v in rows[at].split()]]
        at += 1
        v = [[0.0] * B for _ in range(T)]
        adv = [[0.0] * B for _ in range(T)]
        grad = [[0.0] * (B * K) for _ in range(T)]
        for b in range(B):
            rho, c, disc, probs = [], [], [], []
            for s in range(T):
                lp = log_soft(target[s][b * K:b * K + K])
                lm = log_soft(actor[s][b * K:b * K + K])
                a = int(act[s][b])
                ratio = math.exp(min(20.0, lp[a] - lm[a]))
                rho.append(min(top_rho, ratio))
                c.append(min(top_c, ratio))
                disc.append(0.0 if done[s][b] == 1 else gamma)
                probs.append([math.exp(x) for x in lp])
            for s in range(T):
                total, product = val[s][b], 1.0
                for u in range(s, T):
                    total += product * rho[u] * (rew[u][b] + disc[u] * val[u + 1][b] - val[u][b])
                    product *= disc[u] * c[u]
                    if product == 0:
                        break
                v[s][b] = total
            for s in range(T):
                after = v[s + 1][b] if s + 1 < T else val[T][b]
                adv[s][b] = rho[s] * (rew[s][b] + disc[s] * after - val[s][b])
                for k in range(K):
                    grad[s][b * K + k] = adv[s][b] * (probs[s][k] - (1 if k == int(act[s][b]) else 0))
        for table in (v, adv, grad):
            for row in table:
                print(" ".join("%.8f" % x for x in row))


main()
