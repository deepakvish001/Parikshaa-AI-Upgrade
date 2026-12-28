import sys


def other_plan_earns(kind, offer, chance, money, plan):
    n = len(kind)

    def guess(i, a):
        same, whole = [], []
        for j in range(n):
            if j % 2 != i % 2:
                whole.append(money[j])
                if kind[j] == kind[i] and offer[j] == a:
                    same.append(money[j])
        use = same if same else whole
        return sum(use) / len(use)

    values = []
    for i in range(n):
        row = plan[kind[i]]
        v = 0.0
        for a in range(len(row)):
            g = guess(i, a)
            v += row[a] * g
            if a == offer[i]:
                v += row[a] / chance[i] * (money[i] - g)
        values.append(v)
    mean = sum(values) / n
    spread = sum((v - mean) ** 2 for v in values) / (n - 1)
    return mean, (spread / n) ** 0.5


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, c, k = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        plan = []
        for _ in range(c):
            plan.append([float(x) for x in data[at:at + k]])
            at += k
        kind, offer, chance, money = [], [], [], []
        for _ in range(n):
            kind.append(int(data[at]))
            offer.append(int(data[at + 1]))
            chance.append(float(data[at + 2]))
            money.append(float(data[at + 3]))
            at += 4
        print("%.6f %.6f" % other_plan_earns(kind, offer, chance, money, plan))


main()
