import sys


def best_stops(share, variances, K):
    T = len(share) - 1
    ratio = [a / (1 - a) for a in share]
    left = [sum(v / (1 + r * v) for v in variances) for r in ratio]
    far = float("inf")
    best = [0.0] + [far] * T
    came = []
    for _ in range(K):
        new, to = [far] * (T + 1), [0] * (T + 1)
        for t in range(1, T + 1):
            half, r = 0.5 * left[t], ratio[t]
            low, pick = far, 0
            for s in range(t):
                total = half * (ratio[s] - r) + best[s]
                if total < low:
                    low, pick = total, s
            new[t], to[t] = low, pick
        best = new
        came.append(to)
    plan = [T]
    for to in reversed(came):
        plan.append(to[plan[-1]])
    return best[T], plan


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, D, K = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        share = [float(v) for v in data[at:at + T + 1]]
        at += T + 1
        variances = [float(v) for v in data[at:at + D]]
        at += D
        cost, plan = best_stops(share, variances, K)
        print("%.9f" % cost)
        print(*plan)


main()
