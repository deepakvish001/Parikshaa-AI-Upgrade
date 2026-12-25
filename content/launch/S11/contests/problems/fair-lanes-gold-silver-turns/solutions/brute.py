import sys


def main():
    data = sys.stdin.read().split()
    m = int(data[1])
    lanes = [(int(data[2 + 3 * i]), int(data[3 + 3 * i]), data[4 + 3 * i]) for i in range(m)]
    used = [False] * m
    order = [0]
    used[0] = True
    degree = {}
    for a, b, c in lanes:
        for s in (a, b):
            degree[s] = degree.get(s, 0) + (1 if c == "G" else -1)
    if any(degree.values()):
        print(-1)
        return

    def walk(at, last, start):
        if len(order) == m:
            return at == start and last != lanes[0][2]
        for i in range(m):
            a, b, c = lanes[i]
            if used[i] or c == last or at not in (a, b):
                continue
            used[i] = True
            order.append(i)
            if walk(b if at == a else a, c, start):
                return True
            order.pop()
            used[i] = False
        return False

    a, b, c = lanes[0]
    if walk(b, c, a) or walk(a, c, b):
        print(*[i + 1 for i in order])
    else:
        print(-1)


main()
