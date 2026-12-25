import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    s = data[2]
    go = [[] for _ in range(n + 1)]
    for i in range(m):
        go[int(data[3 + 2 * i])].append(int(data[4 + 2 * i]))
    best = 0
    path = []

    def walk(u):
        nonlocal best
        path.append(u)
        colours = [s[x - 1] for x in path]
        best = max(best, max(colours.count(c) for c in set(colours)))
        for v in go[u]:
            if v in path or not walk(v):
                return False
        path.pop()
        return True

    for start in range(1, n + 1):
        path.clear()
        if not walk(start):
            print(-1)
            return
    print(best)


main()
