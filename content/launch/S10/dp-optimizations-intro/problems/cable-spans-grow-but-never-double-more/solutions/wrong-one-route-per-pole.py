import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    x = data[1:n + 1]
    v = data[n + 1:]
    best = [None] * n
    last = [0] * n
    best[0] = v[0]
    for k in range(1, n):
        for j in range(k):
            if best[j] is None:
                continue
            d = x[k] - x[j]
            if j and not last[j] <= d <= 2 * last[j]:
                continue
            if best[k] is None or best[j] + v[k] > best[k]:
                best[k] = best[j] + v[k]
                last[k] = d
    print(max(b for b in best if b is not None))


main()
