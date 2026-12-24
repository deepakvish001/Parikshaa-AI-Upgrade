import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    far = 10**9
    best = [far] * (n + 1)
    best[1] = 0
    changed = True
    while changed:
        changed = False
        for i in range(m):
            a, b = data[2 + 2 * i], data[3 + 2 * i]
            for x, y in ((a, b), (b, a)):
                if best[x] + 1 < best[y]:
                    best[y] = best[x] + 1
                    changed = True
    if best[n] >= far:
        print(-1)
        return
    route = [n]
    while route[-1] != 1:
        here = route[-1]
        options = []
        for i in range(m):
            a, b = data[2 + 2 * i], data[3 + 2 * i]
            if a == here and best[b] == best[here] - 1:
                options.append(b)
            if b == here and best[a] == best[here] - 1:
                options.append(a)
        route.append(min(options))
    print(best[n])
    print(*route[::-1])


main()
