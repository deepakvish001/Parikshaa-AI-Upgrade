import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, K = data[0], data[1]
    c = data[2:2 + n]
    parent = data[2 + n:]
    best = None
    for choice in range(1 << (n - 1)):
        load = [0] * n
        for k in range(n - 1):
            end = k + 1 if choice >> k & 1 else parent[k] - 1
            load[end] += 1
        if max(load) <= K:
            total = sum(c[v] for v in range(n) if load[v])
            if best is None or total < best:
                best = total
    print(best)


main()
