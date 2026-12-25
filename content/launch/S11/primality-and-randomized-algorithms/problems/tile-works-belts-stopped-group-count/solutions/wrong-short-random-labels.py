import sys
import random


def count_groups(n, belts, queries):
    # belts[i] = (u, v) is belt i + 1; queries holds lists of belt numbers. Return one count per query.
    next_to = [[] for _ in range(n + 1)]
    for i, (u, v) in enumerate(belts):
        next_to[u].append((v, i))
        next_to[v].append((u, i))
    above = [-1] * (n + 1)
    seen = [False] * (n + 1)
    seen[1] = True
    order = [1]
    in_tree = [False] * len(belts)
    for u in order:
        for v, i in next_to[u]:
            if not seen[v]:
                seen[v] = True
                above[v] = i
                in_tree[i] = True
                order.append(v)
    label = [0] * len(belts)
    here = [0] * (n + 1)
    for i, (u, v) in enumerate(belts):
        if not in_tree[i]:
            label[i] = random.Random(i).getrandbits(8)
            here[u] ^= label[i]
            here[v] ^= label[i]
    for u in reversed(order[1:]):
        i = above[u]
        label[i] = here[u]
        a, b = belts[i]
        here[a + b - u] ^= here[u]
    answers = []
    for stopped in queries:
        basis = []
        for belt in stopped:
            value = label[belt - 1]
            for other in basis:
                value = min(value, value ^ other)
            if value:
                basis.append(value)
        rank = len(basis)
        answers.append(1 + len(stopped) - rank)  # viz: day
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[0], data[1], data[2]
    belts = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(m)]
    at = 3 + 2 * m
    queries = []
    for _ in range(q):
        queries.append(data[at + 1:at + 1 + data[at]])
        at += data[at] + 1
    print(*count_groups(n, belts, queries), sep="\n")


main()
