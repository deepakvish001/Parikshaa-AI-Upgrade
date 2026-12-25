import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    arrows = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n - 1)]
    best = n
    for mask in range(1 << (n - 1)):
        flips = bin(mask).count("1")
        if flips >= best:
            continue
        out = [[] for _ in range(n + 1)]
        for i, (a, b) in enumerate(arrows):
            if mask >> i & 1:
                a, b = b, a
            out[a].append(b)
        longest = [0] * (n + 1)
        for _ in range(n):
            for u in range(1, n + 1):
                for v in out[u]:
                    longest[u] = max(longest[u], longest[v] + 1)
        if max(longest) <= k:
            best = flips
    print(best)


main()
