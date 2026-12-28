import sys


def tokens_a_round(chances, k):
    total, alive = 0.0, 1.0
    for kept in range(k):
        total += alive * (1.0 - chances[kept]) * (kept + 1)
        alive *= chances[kept]
    return total + alive * (k + 1)


def pick(speeds):
    top = max(speeds)
    for k, s in enumerate(speeds):
        if s >= top - 1e-9:
            return k, s


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        M, K = int(data[at]), int(data[at + 1])
        c, v = float(data[at + 2]), float(data[at + 3])
        at += 4
        share = [int(x) for x in data[at:at + M]]
        at += M
        ks, best, need_time = [], [], [0.0] * (K + 1)
        for m in range(M):
            row = [float(x) for x in data[at:at + K]]
            at += K
            speeds = []
            for k in range(K + 1):
                e = tokens_a_round(row, k)
                cost = 1.0 + k * c + k * v
                speeds.append(e / cost)
                need_time[k] += share[m] * cost / e
            k, s = pick(speeds)
            ks.append(k)
            best.append(s)
        k, s = pick([sum(share) / x for x in need_time])
        print(" ".join(map(str, ks)))
        print(" ".join("%.6f" % x for x in best))
        print("%d %.6f" % (k, s))


main()
