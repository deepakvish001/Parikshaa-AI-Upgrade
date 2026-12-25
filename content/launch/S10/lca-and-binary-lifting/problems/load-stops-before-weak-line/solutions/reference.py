import sys


def stop_pole(n, parent, rating, requests):
    # rating[i] belongs to the line above pole i. requests holds (u, v, w). Return a list of poles.
    levels = n.bit_length()
    depth = [0] * (n + 1)
    for i in range(2, n + 1):
        depth[i] = depth[parent[i]] + 1
    up = [[1, 1] + parent[2:]]
    low = [rating[:]]
    for k in range(1, levels):
        prev, small = up[-1], low[-1]
        up.append([prev[p] for p in prev])
        low.append([a if a < small[p] else small[p] for a, p in zip(small, prev)])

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

    def weakest(x, steps):
        best = 10 ** 9
        for k in range(levels):
            if steps >> k & 1:
                best = min(best, low[k][x])
                x = up[k][x]
        return best

    answers = []
    for u, v, w in requests:
        top = meet(u, v)
        x = u
        for k in range(levels - 1, -1, -1):
            if depth[x] - (1 << k) >= depth[top] and low[k][x] >= w:
                x = up[k][x]  # viz: climb
        if x != top:
            answers.append(x)
            continue
        need = depth[v] - depth[top]
        if weakest(v, need) >= w:
            answers.append(v)  # viz: clean
            continue
        y = v
        for k in range(levels - 1, -1, -1):
            if (1 << k) < need and weakest(up[k][y], need - (1 << k)) < w:
                y = up[k][y]
                need -= 1 << k
        answers.append(parent[y])  # viz: down
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    parent = [0, 0] + data[2:n + 1]
    rating = [10 ** 9, 10 ** 9] + data[n + 1:2 * n]
    rest = data[max(2, 2 * n):]
    requests = list(zip(rest[0::3], rest[1::3], rest[2::3]))
    print("\n".join(map(str, stop_pole(n, parent, rating, requests))))


main()
