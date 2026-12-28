import sys


def estimate(seen, alpha):
    q = 0.0
    for count, x in enumerate(seen, 1):
        if count * alpha <= 1:
            q = sum(seen[:count]) / count
        else:
            q = (1 - alpha) * q + alpha * x
    return q


def drive(points, coins, spare, eps, alpha):
    roads = len(points[0])
    seen = [[] for _ in range(roads)]
    q = [0.0] * roads
    taken, earned = [], 0
    for t, row in enumerate(points):
        if coins[t] < eps:
            road = spare[t]
        else:
            road = 0
            while q[road] < max(q) - 1e-9:
                road += 1
        seen[road].append(row[road])
        q[road] = estimate(seen[road], alpha)
        taken.append(road)
        earned += row[road]
    return taken, earned


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        eps, alpha = float(data[at + 2]), float(data[at + 3])
        at += 4
        points = [[int(x) for x in data[at + i * k:at + i * k + k]] for i in range(n)]
        at += n * k
        coins = [float(x) for x in data[at:at + n]]
        at += n
        spare = [int(x) for x in data[at:at + n]]
        at += n
        taken, earned = drive(points, coins, spare, eps, alpha)
        print(" ".join(str(r) for r in taken))
        print(earned)


main()
