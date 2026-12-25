import sys


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    ready = [[] for _ in range(n)]
    for i in range(m):
        kind, u, v, c = (int(x) for x in data[3 + 4 * i:7 + 4 * i])
        ready[max(u, v) - 1].append((kind, u - 1, v - 1, c))
    t = []

    def go(i):
        if i == n:
            return True
        for value in range(k + 1):
            t.append(value)
            ok = True
            for kind, u, v, c in ready[i]:
                if kind == 1:
                    ok = ok and t[u] + t[v] <= c
                elif kind == 2:
                    ok = ok and t[u] + t[v] >= c
                else:
                    ok = ok and t[u] - t[v] <= c
            if ok and go(i + 1):
                return True
            t.pop()
        return False

    if go(0):
        print("YES")
        print(*t)
    else:
        print("NO")


main()
