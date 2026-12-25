import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[:2]
    cut = 2 + 3 * n
    a, u, d = data[2:cut:3], data[3:cut:3], data[4:cut:3]
    rules = [data[cut + 4 * r:cut + 4 * r + 4] for r in range(m)]
    x = a[:]
    near = [[] for _ in range(n)]
    for i, j, c, p in rules:
        near[i - 1].append((j - 1, c, p, 0))
        near[j - 1].append((i - 1, -c, 0, p))

    def part(i, y):
        cost = u[i] * (y - a[i]) if y > a[i] else d[i] * (a[i] - y)
        for j, c, up, down in near[i]:
            z = y - x[j] - c
            cost += up * z if z > 0 else -down * z
        return cost

    for _ in range(100):
        same = True
        for i in range(n):
            best = min([x[i], a[i]] + [x[j] + c for j, c, _, _ in near[i]], key=lambda y: part(i, y))
            if part(i, best) < part(i, x[i]):
                x[i] = best
                same = False
        if same:
            break
    total = 0
    for i in range(n):
        total += u[i] * (x[i] - a[i]) if x[i] > a[i] else d[i] * (a[i] - x[i])
    for i, j, c, p in rules:
        total += p * max(0, x[i - 1] - x[j - 1] - c)
    print(total)


main()
