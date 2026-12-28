import sys


def checked_by_team(day, score, fraud, amount, budget):
    n = len(day)
    checked = caught = saved = 0
    for i in range(n):
        before = 0
        for j in range(n):
            if day[j] == day[i] and (score[j] > score[i] or (score[j] == score[i] and j < i)):
                before += 1
        if before < budget:
            checked += 1
            if fraud[i]:
                caught += 1
                saved += amount[i]
    if sum(fraud) == 0:
        return 0.0, 0.0, 0.0
    lost = sum(a for a, f in zip(amount, fraud) if f)
    return caught / checked, caught / sum(fraud), saved / lost


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, budget = int(data[at]), int(data[at + 1])
        at += 2
        day = [int(x) for x in data[at:at + n]]
        score = [float(x) for x in data[at + n:at + 2 * n]]
        fraud = [int(x) for x in data[at + 2 * n:at + 3 * n]]
        amount = [int(x) for x in data[at + 3 * n:at + 4 * n]]
        at += 4 * n
        print("%.6f %.6f %.6f" % checked_by_team(day, score, fraud, amount, budget))


main()
