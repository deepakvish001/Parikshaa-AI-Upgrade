import math
import sys


def weights(counts, rarity):
    return [math.log(1 + c) * r for c, r in zip(counts, rarity)]


def cosine(q, x):
    dot = size_q = size_x = 0.0
    for a, b in zip(q, x):
        dot += a * b
        size_q += a * a
        size_x += b * b
    if size_q == 0 or size_x == 0:
        return 0.0
    return dot / math.sqrt(size_q * size_x)


def search_book(recipes, questions, k):
    N, V = len(recipes), len(recipes[0])
    rarity = []
    for w in range(V):
        holders = sum(1 for row in recipes if row[w] > 0)
        rarity.append(math.log((N + 1) / (holders + 0.5)))
    book = [weights(row, rarity) for row in recipes]
    ids, matches = [], []
    for question in questions:
        q = weights(question, rarity)
        found = [cosine(q, x) for x in book]
        order = sorted(range(N), key=lambda d: (-round(found[d], 9), d))[:k]
        ids.append(order)
        matches.append([found[d] for d in order])
    return ids, matches


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        N, V, Q, k = (int(x) for x in data[at:at + 4])
        at += 4
        rows = []
        for _ in range(N + Q):
            rows.append([int(x) for x in data[at:at + V]])
            at += V
        ids, matches = search_book(rows[:N], rows[N:], k)
        for row, values in zip(ids, matches):
            print(" ".join("%d %.6f" % (d, x) for d, x in zip(row, values)))


main()
