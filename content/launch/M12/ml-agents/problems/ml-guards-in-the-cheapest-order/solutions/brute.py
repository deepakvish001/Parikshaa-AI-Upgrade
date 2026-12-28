import sys


def solve(teams):
    known = {}

    def rest(done):
        if done in known:
            return known[done]
        best = None
        for g, (tight, cost, stop, _) in enumerate(teams):
            k = done[g]
            if k == len(cost):
                continue
            end = len(cost) if tight else k + 1
            spent, alive = 0.0, 1.0
            for i in range(k, end):
                spent += alive * cost[i]
                alive *= 1 - stop[i]
            total = spent + alive * rest(done[:g] + (end,) + done[g + 1:])
            if best is None or total < best:
                best = total
        known[done] = 0.0 if best is None else best
        return known[done]

    passed = 1000000.0
    for _, _, _, catch in teams:
        for d in catch:
            passed *= 1 - d
    return rest((0,) * len(teams)), passed


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        g = int(data[at])
        at += 1
        teams = []
        for _ in range(g):
            k, tight = int(data[at]), data[at + 1] == "1"
            at += 2
            rows = [[float(x) for x in data[at + r * k:at + r * k + k]] for r in range(3)]
            at += 3 * k
            teams.append((tight, rows[0], rows[1], rows[2]))
        print("%.6f %.6f" % solve(teams))


main()
