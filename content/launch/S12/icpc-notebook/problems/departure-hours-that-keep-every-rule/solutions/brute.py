import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, K, m = data[:3]
    spans = [range(data[3 + 2 * i], data[4 + 2 * i] + 1) for i in range(n)]
    rest = data[3 + 2 * n:]
    rules = [rest[4 * i:4 * i + 4] for i in range(m)]
    for t in itertools.product(*spans):
        for kind, u, v, s in rules:
            a, b = t[u - 1], t[v - 1]
            if not (a + b <= s if kind == 1 else a + b >= s if kind == 2 else a - b >= s):
                break
        else:
            print("YES")
            print(*t)
            return
    print("NO")


import itertools

main()
