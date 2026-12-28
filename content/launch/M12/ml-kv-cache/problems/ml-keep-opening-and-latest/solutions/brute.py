import sys
import math


def windowed_outputs(Q, K, V, s, w):
    memory = []
    result = []
    for q, k, v in zip(Q, K, V):
        memory.append((k, v))
        if len(memory) > s + w:
            memory.pop(s)
        scores = [sum(a * b for a, b in zip(q, key)) / math.sqrt(len(q)) for key, _ in memory]
        top = max(scores)
        weights = [math.exp(x - top) for x in scores]
        total = sum(weights)
        result.append([sum(a * val[c] for a, (_, val) in zip(weights, memory)) / total for c in range(len(v))])
    return result


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m, s, w = (int(x) for x in data[at:at + 5])
        at += 5
        tables = []
        for width in (d, d, m):
            tables.append([[float(x) for x in data[at + r * width:at + (r + 1) * width]] for r in range(n)])
            at += n * width
        for row in windowed_outputs(tables[0], tables[1], tables[2], s, w):
            print(" ".join("%.6f" % x for x in row))


main()
