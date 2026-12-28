import heapq
import sys
import numpy as np


def best_offers(items, queries, k):
    items = items.tolist()
    size = [sum(v * v for v in x) for x in items]
    walk = sorted(range(len(items)), key=lambda i: (-size[i], i))
    best, looked = [], []
    for q in queries.tolist():
        power = sum(v * v for v in q)
        held, seen = [], 0
        for i in walk:
            if len(held) == k:
                w = held[0][0]
                if w > 0 and power * size[i] < w * w:
                    break
            seen += 1
            s = (sum(a * b for a, b in zip(q, items[i])), -i)
            if len(held) < k:
                heapq.heappush(held, s)
            elif s > held[0]:
                heapq.heapreplace(held, s)
        best.append([-i for _, i in sorted(held, reverse=True)])
        looked.append(seen)
    return best, looked


def main():
    data = np.array(sys.stdin.buffer.read().split(), dtype=np.int64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, d, m, k = (int(v) for v in data[at:at + 4])
        at += 4
        items = data[at:at + n * d].reshape(n, d)
        at += n * d
        queries = data[at:at + m * d].reshape(m, d)
        at += m * d
        best, looked = best_offers(items, queries, k)
        for ids, c in zip(best, looked):
            out.append(" ".join(str(int(v)) for v in ids) + " " + str(int(c)))
    print("\n".join(out))


main()
