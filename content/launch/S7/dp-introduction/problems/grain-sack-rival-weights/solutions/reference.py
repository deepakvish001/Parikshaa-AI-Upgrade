import sys


def best_earning(weights):
    top = max(weights)
    money = [0] * (top + 1)
    for w in weights:
        money[w] += w
    best = [0] * (top + 1)
    best[1] = money[1]
    for w in range(2, top + 1):
        best[w] = max(best[w - 1], best[w - 2] + money[w])  # viz: weight
    return best[top]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(best_earning(data[1:]))


main()
