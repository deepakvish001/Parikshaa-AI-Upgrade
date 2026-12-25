def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    load = [next(data) for _ in range(n)]
    for _ in range(q):
        t, a, b, k = next(data), next(data), next(data), next(data)
        if t == 1:
            load[a - 1] = b
            continue
        best = -1
        for start in (a - 1, a):
            part = sorted(load[start:b:2], reverse=True)
            if len(part) >= k:
                best = max(best, sum(part[:k]))
        print(best)


import sys
main()
