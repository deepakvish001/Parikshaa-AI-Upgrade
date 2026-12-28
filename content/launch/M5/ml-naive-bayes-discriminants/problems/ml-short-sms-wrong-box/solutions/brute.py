import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, V, K, m = (int(x) for x in data[at:at + 4])
        alpha = float(data[at + 4])
        at += 5
        rows = []
        for _ in range(n):
            rows.append([int(x) for x in data[at:at + V]])
            at += V
        box = [int(x) for x in data[at:at + n]]
        at += n
        logs, prior = [], []
        for k in range(K):
            mine = [rows[i] for i in range(n) if box[i] == k]
            top = [alpha + sum(r[j] for r in mine) for j in range(V)]
            whole = math.fsum(top)
            logs.append([math.log(v / whole) for v in top])
            prior.append(math.log(len(mine) / n))
        for _ in range(m):
            x = [int(v) for v in data[at:at + V]]
            at += V
            scores = [prior[k] + math.fsum(c * g for c, g in zip(x, logs[k]) if c) for k in range(K)]
            best = max(scores)
            pick = 0
            while scores[pick] < best - 1e-9:
                pick += 1
            print("%d %.6f" % (pick, scores[pick]))


main()
