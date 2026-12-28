import sys


def miss_bill(target, guess, weight, kind, how):
    costs, total, heavy = [], 0.0, 0.0
    for a, b, w in zip(target, guess, weight):
        gap = a - b if a > b else b - a
        cost = gap * gap * w if kind == "square" else gap * w
        costs.append(cost)
        total += cost
        heavy += w
    if how == "none":
        return costs
    if how == "sum":
        return [total]
    return [total / heavy if heavy > 0 else 0.0]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, kind, how = int(data[at]), data[at + 1], data[at + 2]
        at += 3
        rows = []
        for _ in range(3):
            rows.append([float(x) for x in data[at:at + n]])
            at += n
        print(" ".join("%.6f" % v for v in miss_bill(rows[0], rows[1], rows[2], kind, how)))


main()
