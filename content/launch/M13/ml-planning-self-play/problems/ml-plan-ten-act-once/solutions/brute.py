import sys


def follow_runner(p, v, track, gust, grip, lam, sd0, keep, draws):
    T, H = len(track), len(draws[0][0])
    mean = [0.0] * H
    pushes, places = [], []
    for t in range(T):
        spread = [sd0] * H
        for table in draws:
            ranked = []
            for j, row in enumerate(table):
                plan = []
                for k in range(H):
                    plan.append(min(1.0, max(-1.0, mean[k] + spread[k] * row[k])))
                x, w, cost = p, v, 0.0
                for k in range(H):
                    w = grip * w + plan[k]
                    x = x + w
                    goal = track[t + k] if t + k < T else track[-1]
                    cost += (x - goal) ** 2 + lam * plan[k] ** 2
                ranked.append((cost, j, plan))
            ranked.sort()
            best = [plan for _, _, plan in ranked[:keep]]
            for k in range(H):
                column = [plan[k] for plan in best]
                mean[k] = sum(column) / keep
                spread[k] = (sum((c - mean[k]) ** 2 for c in column) / keep) ** 0.5
        v = grip * v + mean[0] + gust[t]
        p = p + v
        pushes.append(mean[0])
        places.append(p)
        mean = mean[1:] + [0.0]
    return pushes, places


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, H, rounds, N, keep = [int(x) for x in data[at:at + 5]]
        grip, lam, sd0, p, v = [float(x) for x in data[at + 5:at + 10]]
        at += 10
        track = [float(x) for x in data[at:at + T]]
        gust = [float(x) for x in data[at + T:at + 2 * T]]
        at += 2 * T
        draws = []
        for _ in range(rounds):
            table = []
            for _ in range(N):
                table.append([float(x) for x in data[at:at + H]])
                at += H
            draws.append(table)
        for row in follow_runner(p, v, track, gust, grip, lam, sd0, keep, draws):
            print(" ".join("%.6f" % x for x in row))


main()
