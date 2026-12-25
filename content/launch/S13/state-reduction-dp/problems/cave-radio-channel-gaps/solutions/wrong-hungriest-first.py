import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    power = [0] + data[1:n + 1]
    near = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        u, v, gap = data[n + 1 + 3 * i:n + 4 + 3 * i]
        near[u].append((v, gap))
        near[v].append((u, gap))
    tuned = [0] * (n + 1)
    for v in sorted(range(1, n + 1), key=lambda i: -power[i]):
        c = 1
        for low, high in sorted((tuned[u] - gap + 1, tuned[u] + gap - 1) for u, gap in near[v] if tuned[u]):
            if low <= c <= high:
                c = high + 1
        tuned[v] = c
    print(sum(power[v] * tuned[v] for v in range(1, n + 1)))


main()
