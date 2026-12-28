import sys


def far(x, c):
    return sum((a - b) ** 2 for a, b in zip(x, c))


def settle_vans(houses, starts, limit):
    vans = [[float(v) for v in s] for s in starts]
    picks, rounds = None, 0
    while rounds < limit:
        rounds += 1
        now = []
        for x in houses:
            gaps = [far(x, c) for c in vans]
            low = min(gaps)
            now.append(next(j for j, g in enumerate(gaps) if g <= low + 1e-7))
        if now == picks:
            break
        picks = now
        for j in range(len(vans)):
            mine = [x for x, p in zip(houses, picks) if p == j]
            if mine:
                vans[j] = [sum(col) / len(mine) for col in zip(*mine)]
    spread = sum(far(x, vans[p]) for x, p in zip(houses, picks)) / len(houses)
    return picks, vans, rounds, spread


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, d, k, limit = data[at:at + 4]
        at += 4
        rows = [data[at + i * d:at + i * d + d] for i in range(n + k)]
        at += (n + k) * d
        picks, vans, rounds, spread = settle_vans(rows[:n], rows[n:], limit)
        print("%d %.6f" % (rounds, spread))
        print(" ".join(map(str, picks)))
        for c in vans:
            print(" ".join("%.6f" % v for v in c))


main()
