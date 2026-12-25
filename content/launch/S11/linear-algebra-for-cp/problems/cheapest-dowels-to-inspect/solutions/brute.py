import sys


def rank(vectors):
    vectors = list(vectors)
    r = 0
    while vectors:
        v = vectors.pop()
        if v:
            r += 1
            low = v & -v
            vectors = [u ^ v if u & low else u for u in vectors]
    return r


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    cost = [int(x) for x in data[2:2 + n]]
    checks = [sum(1 << i for i in range(n) if s[i] == "1") for s in data[2 + n:2 + n + m]]
    best = None
    for mask in range(1 << n):
        price = 0
        chosen = 0
        extra = []
        for i in range(n):
            if mask >> i & 1:
                price += cost[i]
                chosen += 1
                extra.append(1 << i)
        if rank(checks + extra) == n:
            if best is None or price < best[0]:
                best = (price, chosen)
    print(best[1], best[0])


main()
