import sys


def best_box(k, bonus, kind, value):
    top = [-1] * len(bonus)
    for t in range(len(bonus)):
        for i in range(len(kind)):
            if kind[i] - 1 == t and (top[t] < 0 or value[i] > value[top[t]]):
                top[t] = i
    key = list(value)
    for t in range(len(bonus)):
        if top[t] >= 0:
            key[top[t]] += bonus[t]  # viz: add
    key.sort(reverse=True)
    return sum(key[:k])


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m, k = d[:3]
    bonus = d[3:3 + m]
    kind = d[3 + m::2]
    value = d[4 + m::2]
    print(best_box(k, bonus, kind, value))


main()
