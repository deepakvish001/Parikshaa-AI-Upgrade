import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    saris = [tuple(data[2 + 3 * i:5 + 3 * i]) for i in range(m)]
    used = [False] * m
    order = [0]
    used[0] = True

    def walk(at, start):
        if len(order) == m:
            return at == start and saris[order[-1]][2] != saris[0][2]
        for i in range(m):
            a, b, f = saris[i]
            if used[i] or f == saris[order[-1]][2] or at not in (a, b):
                continue
            used[i] = True
            order.append(i)
            if walk(a + b - at, start):
                return True
            order.pop()
            used[i] = False
        return False

    for start, end in ((saris[0][0], saris[0][1]), (saris[0][1], saris[0][0])):
        if walk(end, start):
            print(*[i + 1 for i in order])
            return
    print(-1)


main()
