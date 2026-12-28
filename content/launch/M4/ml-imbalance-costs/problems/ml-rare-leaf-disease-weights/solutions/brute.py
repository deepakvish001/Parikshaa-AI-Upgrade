import sys


def fair_mistakes(truth, guess, k):
    n = len(truth)
    present = len(set(truth))
    weights = []
    for c in range(k):
        size = sum(1 for x in truth if x == c)
        weights.append(n / (present * size) if size else 0.0)
    wrong = whole = 0.0
    for a, b in zip(truth, guess):
        whole += weights[a]
        if a != b:
            wrong += weights[a]
    return weights, wrong / whole


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, k = data[at], data[at + 1]
        at += 2
        weights, share = fair_mistakes(data[at:at + n], data[at + n:at + 2 * n], k)
        at += 2 * n
        print(" ".join("%.6f" % w for w in weights))
        print("%.6f" % share)


main()
