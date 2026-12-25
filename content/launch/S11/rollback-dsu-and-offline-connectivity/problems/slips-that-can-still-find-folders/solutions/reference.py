import sys


def tally_slips(n, subject, amount, tubes, d):
    # tubes[i] is taken counts on day i+1 if i+1 <= d. Return d+1 counts.
    parent = list(range(n + 1))
    bag = [None] * (n + 1)
    for i in range(n):
        a = amount[i]
        bag[i + 1] = {subject[i]: (a, 0) if a > 0 else (0, -a)}
    total = 0

    def join(u, v):
        nonlocal total
        while parent[u] != u:
            parent[u] = parent[parent[u]]
            u = parent[u]
        while parent[v] != v:
            parent[v] = parent[parent[v]]
            v = parent[v]
        if u == v:
            return
        if len(bag[u]) < len(bag[v]):
            u, v = v, u
        parent[v] = u
        big = bag[u]
        for key, (folders, slips) in bag[v].items():
            have_folders, have_slips = big.get(key, (0, 0))
            total += folders * have_slips + slips * have_folders  # viz: merge
            big[key] = (folders + have_folders, slips + have_slips)

    for u, v in tubes[d:]:
        join(u, v)
    counts = [0] * (d + 1)
    for day in range(d, 0, -1):
        counts[day] = total  # viz: day
        join(*tubes[day - 1])
    counts[0] = total
    return counts


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, d = data[:3]
    subject = data[3:3 + n]
    amount = data[3 + n:3 + 2 * n]
    base = 3 + 2 * n
    tubes = [(data[base + 2 * i], data[base + 2 * i + 1]) for i in range(m)]
    print(*tally_slips(n, subject, amount, tubes, d))


main()
