import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    files, limits = data[1:n + 1], data[n + 1:]
    value = []
    for f, k in zip(files, limits):
        g = [0] * (f + 1)
        for x in range(1, f + 1):
            seen = {g[x - d] for d in range(1, min(k, x) + 1)}
            while g[x] in seen:
                g[x] += 1
        value.append(g[f])
    count = 0
    for left in range(n):
        acc = 0
        for right in range(left, n):
            acc ^= value[right]
            count += acc == 0
    print(count)


main()
