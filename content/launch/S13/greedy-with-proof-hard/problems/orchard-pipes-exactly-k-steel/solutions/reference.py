import sys


def least_costs(n, pipes):
    # pipes holds (u, v, c, s), plots are 1-based, s = 1 is steel. Return the n answers.
    MISSING = 10**12  # the price of a plastic pipe that does not exist
    up = [0] * (n + 1)  # the next plot on the way to the root, 0 for a root
    price = [0] * (n + 1)  # the price of the pipe to it, -1 for steel

    def make_root(v):
        before, cost = 0, 0
        while v:
            after, old = up[v], price[v]
            up[v], price[v] = before, cost
            before, cost, v = v, old, after

    def useful(kind):
        # the pipes of one kind that Kruskal's rule keeps, cheap to dear
        group = list(range(n + 1))
        kept = []
        for c, u, v in sorted((c, u, v) for u, v, c, s in pipes if s == kind):
            a, b = u, v
            while group[a] != a:
                group[a] = group[group[a]]
                a = group[a]
            while group[b] != b:
                group[b] = group[group[b]]
                b = group[b]
            if a != b:
                group[a] = b
                kept.append((c, u, v))
        return kept

    plastic = useful(0)
    total = MISSING * (n - 1 - len(plastic))
    for c, u, v in plastic:
        make_root(u)
        up[u], price[u] = v, c
        total += c
    changes = []
    for c, u, v in useful(1):
        make_root(u)
        x = worst = v
        while up[x]:
            if price[x] > price[worst]:
                worst = x
            x = up[x]
        saved = MISSING
        if x == u:
            saved = price[worst]
            up[worst] = price[worst] = 0
        make_root(v)
        up[v], price[v] = u, -1
        changes.append(c - saved)  # viz: steel
    changes.sort()
    answers = [-1] * n
    for k in range(len(changes) + 1):
        if k:
            total += changes[k - 1]
        if total < MISSING // 2:
            answers[k] = total
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    print(*least_costs(data[0], list(zip(data[2::4], data[3::4], data[4::4], data[5::4]))))


main()
