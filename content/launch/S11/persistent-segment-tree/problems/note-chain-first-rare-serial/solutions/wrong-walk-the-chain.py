import sys


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q, t = next(data), next(data), next(data)
    s = [0] + [next(data) for _ in range(n)]
    p = [0, 0] + [next(data) for _ in range(n - 1)]
    last = 0
    for _ in range(q):
        v = next(data) ^ last
        m = next(data) ^ last
        times = {}
        for _ in range(m):
            times[s[v]] = times.get(s[v], 0) + 1
            v = p[v]
        last = 1
        while times.get(last, 0) >= t:
            last += 1
        print(last)


main()
