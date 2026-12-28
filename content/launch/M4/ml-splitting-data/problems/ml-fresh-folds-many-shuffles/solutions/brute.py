import sys


def score_shuffles(booth, packets, orders, k):
    n = len(booth)
    scores = []
    for order in orders:
        piles = [order[j::k] for j in range(k)]
        total = 0.0
        for j in range(k):
            train = [i for q in range(k) if q != j for i in piles[q]]
            for i in piles[j]:
                same = [packets[x] for x in train if booth[x] == booth[i]]
                if not same:
                    same = [packets[x] for x in train]
                total += (packets[i] - sum(same) / len(same)) ** 2
        scores.append((total / n) ** 0.5)
    mean = sum(scores) / len(scores)
    if len(scores) == 1:
        return scores, mean, 0.0
    return scores, mean, (sum((s - mean) ** 2 for s in scores) / (len(scores) - 1)) ** 0.5


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, k, r = data[at:at + 3]
        at += 3
        booth = data[at:at + n]
        packets = data[at + n:at + 2 * n]
        at += 2 * n
        orders = [data[at + i * n:at + (i + 1) * n] for i in range(r)]
        at += r * n
        scores, mean, spread = score_shuffles(booth, packets, orders, k)
        print(" ".join("%.6f" % s for s in scores))
        print("%.6f %.6f" % (mean, spread))


main()
