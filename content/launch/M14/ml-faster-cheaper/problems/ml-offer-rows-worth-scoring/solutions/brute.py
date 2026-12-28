import sys


def best_offers(items, queries, k):
    size = [sum(v * v for v in x) for x in items]
    walk = sorted(range(len(items)), key=lambda i: (-size[i], i))
    best, looked = [], []
    for q in queries:
        power = sum(v * v for v in q)
        held = []
        seen = 0
        for i in walk:
            if len(held) == k:
                w = -held[-1][0]
                if w > 0 and power * size[i] < w * w:
                    break
            seen += 1
            held.append((-sum(a * b for a, b in zip(q, items[i])), i))
            held.sort()
            del held[k:]
        best.append([i for _, i in held])
        looked.append(seen)
    return best, looked


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        n, d, m, k = data[at:at + 4]
        at += 4
        rows = [data[at + i * d:at + i * d + d] for i in range(n + m)]
        at += (n + m) * d
        best, looked = best_offers(rows[:n], rows[n:], k)
        for ids, c in zip(best, looked):
            print(*ids, c)


main()
