import sys


def lantern_cost(n, m, cost):
    # cost[i][j] is 0 for sacks. Return the smallest total cost.
    dark = {(i, j) for i in range(n) for j in range(m) if cost[i][j]}
    lights = {}
    for i, j in dark:
        seen = {(i, j)}
        for di, dj in ((0, 1), (1, 0), (0, -1), (-1, 0)):
            x, y = i + di, j + dj
            while (x, y) in dark:
                seen.add((x, y))
                x, y = x + di, y + dj
        lights[(i, j)] = seen
    total = 0
    while dark:
        useful = [s for s in lights if lights[s] & dark]
        s = min(useful, key=lambda t: (cost[t[0]][t[1]] / len(lights[t] & dark), t))
        total += cost[s[0]][s[1]]
        dark -= lights[s]
    return total
    size = 3 ** m
    far = 10 ** 18
    # plain, bright, owed: the current row has nothing yet, a lantern, an open promise
    plain, bright, owed = [far] * size, [far] * size, [far] * size
    plain[0] = 0
    for i in range(n):
        step = 1
        for j in range(m):
            price = cost[i][j]  # viz: cell
            for base in range(0, size, 3 * step):
                for x in range(base, base + step):
                    y = x + step
                    z = y + step
                    a, b, c = plain[x], plain[y], plain[z]
                    d, e, f = bright[x], bright[y], bright[z]
                    if price:
                        g, h, k = owed[x], owed[y], owed[z]
                        hang = min(a, b, c, d, e, f, g, h, k) + price
                        plain[x] = far
                        plain[z] = c if c < a else a
                        owed[x] = g if g < a else a
                        bright[y] = e if e < hang else hang
                    else:
                        plain[x] = min(a, b, d, e)
                        plain[y] = plain[z] = bright[x] = bright[y] = bright[z] = far
                        owed[x] = owed[y] = owed[z] = far
            step *= 3
        plain = list(map(min, plain, bright))
        bright, owed = [far] * size, [far] * size
    best = far
    for state in range(size):
        rest = state
        while rest and rest % 3 != 2:
            rest //= 3
        if rest == 0:
            best = min(best, plain[state])
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    cost = [data[2 + i * m:2 + i * m + m] for i in range(n)]
    print(lantern_cost(n, m, cost))


main()
