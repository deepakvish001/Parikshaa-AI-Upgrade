import sys


def best_earning(weights, d):
    top = max(weights)
    money = [0] * (top + 1)
    for w in weights:
        money[w] += w
    best = [0] * (top + 1)
    for w in range(1, top + 1):
        before = best[w - d - 1] if w > d else 0
        best[w] = max(best[w - 1], before + money[w])  # viz: weight
    return best[top]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(best_earning(data[2:], data[1]))


main()
