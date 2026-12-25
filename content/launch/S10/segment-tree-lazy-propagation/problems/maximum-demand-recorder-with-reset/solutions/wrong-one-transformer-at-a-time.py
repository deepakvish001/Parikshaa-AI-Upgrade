import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    now = [next(data) for _ in range(n)]
    seen = now[:]
    for _ in range(q):
        t, l, r = next(data), next(data), next(data)
        if t == 1 or t == 2:
            x = next(data)
            for i in range(l - 1, r):
                now[i] = now[i] + x if t == 1 else x
                if now[i] > seen[i]:
                    seen[i] = now[i]
        elif t == 3:
            print(max(seen[l - 1:r]))
        else:
            for i in range(l - 1, r):
                seen[i] = now[i]


main()
