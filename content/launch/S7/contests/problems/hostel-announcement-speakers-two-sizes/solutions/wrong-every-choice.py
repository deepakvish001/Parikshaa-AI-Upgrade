import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    p = [int(x) for x in data[1:n + 1]]
    q = [int(x) for x in data[n + 1:2 * n + 1]]
    near = [[] for _ in range(n)]
    for i in range(n - 1):
        u, v = int(data[2 * n + 1 + 2 * i]) - 1, int(data[2 * n + 2 + 2 * i]) - 1
        near[u].append(v)
        near[v].append(u)
    best = None
    for code in range(3 ** n):
        heard = [False] * n
        cost, left = 0, code
        for x in range(n):
            left, kind = divmod(left, 3)
            if kind == 0:
                continue
            cost += p[x] if kind == 1 else q[x]
            front = [x]
            heard[x] = True
            for _ in range(kind):
                front = [z for y in front for z in near[y]]
                for z in front:
                    heard[z] = True
        if all(heard) and (best is None or cost < best):
            best = cost
    print(best)


main()
