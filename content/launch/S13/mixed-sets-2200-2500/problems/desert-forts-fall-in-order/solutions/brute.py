import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, engines = data[0], data[1]
    s = data[2:2 + n]
    near = [[] for _ in range(n)]
    for i, p in enumerate(data[2 + n:], 1):
        near[i].append(p - 1)
        near[p - 1].append(i)
    INF = 10**18
    lost = [[INF] * (engines + 1) for _ in range(1 << n)]
    lost[0][0] = 0
    for taken in range(1 << n):
        for v in range(n):
            if taken >> v & 1:
                continue
            pay = s[v] + max([s[u] for u in near[v] if not taken >> u & 1], default=0)
            after = lost[taken | 1 << v]
            for k in range(engines + 1):
                after[k] = min(after[k], lost[taken][k] + pay)
                if k < engines:
                    after[k + 1] = min(after[k + 1], lost[taken][k])
    print(min(lost[-1]))


main()
