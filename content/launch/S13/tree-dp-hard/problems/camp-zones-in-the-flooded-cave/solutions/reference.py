import sys


def camp_zones(n, up, floods):
    # up[i] for i = 2..n; floods is a list of lists. Return the list of answers.
    P = 1009
    size = [1] * (n + 1)
    for v in range(n, 1, -1):
        size[up[v]] += size[v]
    # Every cavern gets its place in a depth-first order; par and depth use places.
    place = [0] * (n + 1)
    free = [0] * (n + 1)
    par, depth = [0] * n, [0] * n
    free[1] = 1
    for v in range(2, n + 1):
        x = place[v] = free[up[v]]
        free[up[v]] += size[v]
        free[v] = x + 1
        par[x] = place[up[v]]
        depth[x] = depth[par[x]] + 1
    inv = [1, 1] + [0] * (P - 2)
    for i in range(2, P):
        inv[i] = (P - P // i) * inv[P % i] % P
    prod, zeros, plus = [1] * n, [0] * n, [0] * n
    for x in range(n - 1, 0, -1):
        plus[x] = 1 if zeros[x] else (prod[x] + 1) % P
        if plus[x]:
            prod[par[x]] = prod[par[x]] * plus[x] % P
        else:
            zeros[par[x]] += 1
    rest = [0] * n
    for x in range(1, n):
        if zeros[par[x]] == (plus[x] == 0):
            rest[x] = prod[par[x]] * inv[plus[x]] % P
    levels = max(1, n.bit_length())
    jump, mul, add, low = [par], [rest], [rest], [par]
    for j in range(levels - 1):
        u, a, b, r = jump[j], mul[j], add[j], low[j]
        jump.append([u[x] for x in u])
        mul.append([a[t] * s % P for t, s in zip(u, a)])
        add.append([(a[t] * s + b[t]) % P for t, s in zip(u, b)])
        low.append([s if s < t else t for s, t in zip(r, r[1 << j:])])

    def meet(x, y):  # the lowest common place, x < y
        j = (y - x).bit_length() - 1
        return min(low[j][x + 1], low[j][y + 1 - (1 << j)])

    answers = []
    for names in floods:
        marks = sorted(place[v] for v in names)
        wet = set(marks)
        points = sorted(wet | {0} | {meet(x, y) for x, y in zip(marks, marks[1:])})
        now = {x: prod[x] for x in points}
        gone = {x: zeros[x] for x in points}
        for i in range(len(points) - 1, -1, -1):
            x = points[i]
            f = 0 if x in wet or gone[x] else now[x]  # viz: count
            if i == 0:
                break
            top = meet(points[i - 1], x)
            d, j = depth[x] - depth[top] - 1, 0
            while d:
                if d & 1:
                    f = (mul[j][x] * f + add[j][x]) % P
                    x = jump[j][x]
                d >>= 1
                j += 1
            if plus[x] == 0:
                gone[top] -= 1
            now[top] = now[top] * inv[plus[x]] * (f + 1) % P
        answers.append(f)
    return answers


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, q = data[0], data[1]
    up = [0, 0] + data[2:n + 1]
    floods, at = [], n + 1
    for _ in range(q):
        floods.append(data[at + 1:at + 1 + data[at]])
        at += 1 + data[at]
    print("\n".join(map(str, camp_zones(n, up, floods))))


main()
