import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m = d[0], d[1]
    s = [d[2 + i * n:2 + (i + 1) * n] for i in range(n)]
    rest = d[2 + n * n:]
    need = [set() for _ in range(n)]
    for i in range(m):
        need[rest[2 * i + 1] - 1].add(rest[2 * i] - 1)
    done, total = set(), 0
    for day in range(n):
        ready = [p for p in range(n) if p not in done and need[p] <= done]
        if not ready:
            print(-1)
            return
        p = max(ready, key=lambda x: (s[x][day], -x))
        done.add(p)
        total += s[p][day]
    print(total)


main()
