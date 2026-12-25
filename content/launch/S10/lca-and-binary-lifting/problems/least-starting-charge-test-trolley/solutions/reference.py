import sys


def start_charge(n, parent, change, trips):
    # change[i] belongs to the line above pole i. trips holds (u, v). Return a list of numbers.
    levels = n.bit_length()
    depth = [0] * (n + 1)
    for i in range(2, n + 1):
        depth[i] = depth[parent[i]] + 1
    up = [[1, 1] + parent[2:]]
    total = [change[:]]
    lowest = [[c if c < 0 else 0 for c in change]]
    highest = [[c if c > 0 else 0 for c in change]]
    for k in range(1, levels):
        jump, s, lo, hi = up[-1], total[-1], lowest[-1], highest[-1]
        up.append([jump[p] for p in jump])
        total.append([a + s[p] for a, p in zip(s, jump)])
        lowest.append([min(lo[i], s[i] + lo[p]) for i, p in enumerate(jump)])
        highest.append([max(hi[i], s[i] + hi[p]) for i, p in enumerate(jump)])

    def meet(a, b):
        if depth[a] < depth[b]:
            a, b = b, a
        d = depth[a] - depth[b]
        for k in range(levels):
            if d >> k & 1:
                a = up[k][a]
        if a == b:
            return a
        for k in range(levels - 1, -1, -1):
            if up[k][a] != up[k][b]:
                a, b = up[k][a], up[k][b]
        return up[0][a]

    def climb(x, steps):
        s = lo = hi = 0
        for k in range(levels):
            if steps >> k & 1:
                lo = min(lo, s + lowest[k][x])
                hi = max(hi, s + highest[k][x])
                s += total[k][x]
                x = up[k][x]  # viz: piece
        return s, lo, hi

    answers = []
    for u, v in trips:
        top = meet(u, v)
        first, first_low, _ = climb(u, depth[u] - depth[top])
        second, _, second_high = climb(v, depth[v] - depth[top])
        worst = min(first_low, first + second - second_high)
        answers.append(-worst)  # viz: join
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    parent = [0, 0] + data[2:n + 1]
    change = [0, 0] + data[n + 1:2 * n]
    rest = data[max(2, 2 * n):]
    trips = list(zip(rest[0::2], rest[1::2]))
    print("\n".join(map(str, start_charge(n, parent, change, trips))))


main()
