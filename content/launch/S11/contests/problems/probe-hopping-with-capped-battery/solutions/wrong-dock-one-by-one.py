import sys


def main():
    data = iter(int(x) for x in sys.stdin.read().split())
    n, ops = next(data), next(data)
    a = [0] + [next(data) for _ in range(n)]
    near = [[] for _ in range(n + 1)]
    for _ in range(n - 1):
        u, v = next(data), next(data)
        near[u].append(v)
        near[v].append(u)
    for _ in range(ops):
        if next(data) == 1:
            x = next(data)
            a[x] = next(data)
            continue
        u, v, c, charge = next(data), next(data), next(data), next(data)
        back = {v: 0}
        queue = [v]
        for x in queue:
            for y in near[x]:
                if y not in back:
                    back[y] = x
                    queue.append(y)
        x = u
        while x:
            charge = min(c, charge + a[x])
            if charge < 0:
                charge = -x
                break
            x = back[x]
        print(charge)


main()
