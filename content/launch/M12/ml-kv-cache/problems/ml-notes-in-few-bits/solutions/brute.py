import sys
import math


def store(row, b):
    lo, hi = min(row), max(row)
    if lo == hi:
        return list(row)
    step = (hi - lo) / (2 ** b - 1)
    return [lo + math.floor((x - lo) / step + 0.5) * step for x in row]


def answer(q, keys, values):
    scores = [sum(x * y for x, y in zip(q, k)) / math.sqrt(len(q)) for k in keys]
    top = max(scores)
    weights = [math.exp(x - top) for x in scores]
    total = sum(weights)
    return [sum(a * v[c] for a, v in zip(weights, values)) / total for c in range(len(values[0]))]


def few_bit_cache(Q, K, V, b):
    keys, values, result, worst = [], [], [], 0.0
    for i, q in enumerate(Q):
        keys.append(store(K[i], b))
        values.append(store(V[i], b))
        got = answer(q, keys, values)
        exact = answer(q, K[:i + 1], V[:i + 1])
        worst = max([worst] + [abs(x - y) for x, y in zip(got, exact)])
        result.append(got)
    return result, worst


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m, b = (int(x) for x in data[at:at + 4])
        at += 4
        tables = []
        for width in (d, d, m):
            tables.append([[float(x) for x in data[at + r * width:at + (r + 1) * width]] for r in range(n)])
            at += n * width
        outputs, worst = few_bit_cache(tables[0], tables[1], tables[2], b)
        for row in outputs:
            print(" ".join("%.6f" % x for x in row))
        print("%.6f" % worst)


main()
