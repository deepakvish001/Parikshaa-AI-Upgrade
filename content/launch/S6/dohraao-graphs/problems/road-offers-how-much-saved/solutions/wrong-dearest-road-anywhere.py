import sys


def offer_savings(n, quotes, offers):
    never = 10**9
    up = list(range(n + 1))
    paid = [never] * (n + 1)
    size = [1] * (n + 1)

    for u, v, c in sorted(quotes, key=lambda r: r[2]):
        while up[u] != u:
            u = up[u]
        while up[v] != v:
            v = up[v]
        if u == v:
            continue
        if size[u] > size[v]:
            u, v = v, u
        up[u] = v
        paid[u] = c  # viz: join
        size[v] += size[u]
    savings = []
    biggest = max(x for x in paid if x < never)
    for u, v, c in offers:
        dearest = 0
        while u != v:
            if paid[u] > paid[v]:
                u, v = v, u
            dearest = paid[u]
            u = up[u]
        savings.append(max(0, biggest - c))
    return savings


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    rows = [data[3 + 3 * i:6 + 3 * i] for i in range(m + q)]
    print(*offer_savings(n, rows[:m], rows[m:]), sep="\n")


main()
