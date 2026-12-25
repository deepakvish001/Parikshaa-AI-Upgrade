import sys


def best_box(k, bonus, kind, value):
    top = [-1] * len(bonus)
    for i in range(len(kind)):
        t = kind[i] - 1
        if top[t] < 0 or value[i] > value[top[t]]:
            top[t] = i  # viz: best
    key = list(value)
    for t in range(len(bonus)):
        if top[t] >= 0:
            key[top[t]] += bonus[t]  # viz: add
    pick = sorted(range(len(value)), key=lambda i: -value[i])[:k]
    return sum(value[i] for i in pick) + sum(bonus[t] for t in {kind[i] - 1 for i in pick})


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m, k = d[:3]
    bonus = d[3:3 + m]
    kind = d[3 + m::2]
    value = d[4 + m::2]
    print(best_box(k, bonus, kind, value))


main()
