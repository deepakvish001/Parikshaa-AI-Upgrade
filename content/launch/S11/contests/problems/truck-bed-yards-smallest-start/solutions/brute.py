import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    a = [0] + data[2:2 + n]
    h = [0] + data[2 + n:2 + 2 * n]
    at = 2 + 2 * n
    near = [[] for _ in range(n + 1)]
    for _ in range(n - 1):
        u, v = data[at], data[at + 1]
        at += 2
        near[u].append(v)
        near[v].append(u)
    for _ in range(q):
        kind, p, r, s = data[at:at + 4]
        at += 4
        if kind == 1:
            a[p], h[p] = r, s
            continue
        came = {r: 0}
        line = [r]
        for w in line:
            for z in near[w]:
                if z not in came:
                    came[z] = w
                    line.append(z)
        route = [p]
        while route[-1] != r:
            route.append(came[route[-1]])

        def drive(x):
            for w in route:
                x = min(h[w], max(0, x + a[w]))
            return x

        low, high = 0, 10 ** 9
        if drive(high) < s:
            print(-1)
            continue
        while low < high:
            middle = (low + high) // 2
            if drive(middle) >= s:
                high = middle
            else:
                low = middle + 1
        print(low)


main()
