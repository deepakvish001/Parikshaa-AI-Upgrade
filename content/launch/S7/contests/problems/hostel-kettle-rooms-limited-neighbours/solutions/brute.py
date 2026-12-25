import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    c = data[2:2 + n]
    near = [[] for _ in range(n)]
    for i in range(n - 1):
        a, b = data[2 + n + 2 * i] - 1, data[3 + n + 2 * i] - 1
        near[a].append(b)
        near[b].append(a)
    best = sum(c)
    for mask in range(1, 1 << n):
        cost = sum(c[i] for i in range(n) if mask >> i & 1)
        if cost >= best:
            continue
        others = [i for i in range(n) if not mask >> i & 1]
        load = [0] * n

        def place(j):
            if j == len(others):
                return True
            for v in near[others[j]]:
                if mask >> v & 1 and load[v] < k:
                    load[v] += 1
                    ok = place(j + 1)
                    load[v] -= 1
                    if ok:
                        return True
            return False

        if place(0):
            best = cost
    print(best)


main()
