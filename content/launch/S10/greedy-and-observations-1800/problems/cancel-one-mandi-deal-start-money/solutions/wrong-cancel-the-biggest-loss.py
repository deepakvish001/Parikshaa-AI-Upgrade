import sys


def least_start(need, gain):
    # Deals are indexed from 0. Return the smallest starting money, at most one deal cancelled.
    n = len(need)
    good = []
    bad = []
    for i in range(n):
        if gain[i] >= 0:
            good.append((need[i], need[i], gain[i]))
        else:
            bad.append((-need[i] - gain[i], need[i], gain[i]))
    good.sort()
    bad.sort()
    order = good + bad
    wants = [0] * n
    money = 0
    for j in range(n):
        wants[j] = order[j][1] - money  # viz: want
        money += order[j][2]
    later = [-10 ** 18] * (n + 1)
    for j in range(n - 1, -1, -1):
        later[j] = max(later[j + 1], wants[j])
    worst = min(range(n), key=lambda j: order[j][2])
    money = 0
    best = 0
    for j in range(n):
        if j != worst:
            best = max(best, order[j][1] - money)
            money += order[j][2]
    return best


def main():
    v = list(map(int, sys.stdin.read().split()))
    print(least_start(v[1::2], v[2::2]))


main()
