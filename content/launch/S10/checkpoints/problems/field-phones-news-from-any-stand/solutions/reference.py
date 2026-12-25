import sys


def spread_times(d, u, v):
    # d[i] is the chart time of stand i+1; line i joins u[i] and v[i]. Return n minutes.
    n = len(d)
    near = [[] for _ in range(n)]
    for a, b in zip(u, v):
        near[a - 1].append(b - 1)
        near[b - 1].append(a - 1)
    order, up = [0], [-1] * n
    for x in order:
        for y in near[x]:
            if y != up[x]:
                up[y] = x
                order.append(y)
    down = [0] * n
    for x in reversed(order):
        sides = sorted((down[y] for y in near[x] if y != up[x]), reverse=True)
        if sides:
            down[x] = d[x] + max(t + i for i, t in enumerate(sides, 1))
    above = [0] * n
    total = [0] * n
    for x in order:
        sides = sorted(((above[x] if y == up[x] else down[y], y) for y in near[x]), reverse=True)
        deg = len(sides)
        before = [0] * (deg + 1)
        after = [0] * (deg + 2)
        for i in range(1, deg + 1):
            before[i] = max(before[i - 1], sides[i - 1][0] + i)
        for i in range(deg, 0, -1):
            after[i] = max(after[i + 1], sides[i - 1][0] + i)
        if deg:
            total[x] = d[x] + before[deg]  # viz: stand
        for i in range(1, deg + 1):
            y = sides[i - 1][1]
            if y != up[x] and deg > 1:
                above[y] = d[x] + max(before[i - 1], after[i + 1] - 1)  # viz: down
    return total


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    d = [int(x) for x in data[1:n + 1]]
    rest = [int(x) for x in data[n + 1:]]
    print(*spread_times(d, rest[0::2], rest[1::2]))


main()
