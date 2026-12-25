import sys


def main():
    k, L, M = map(int, sys.stdin.read().split())
    p = 998244353
    if k == 1:
        print(1 if L <= M else 0)
        return
    counts = []
    for t in range(1, k + 1):
        target, top = t * L, t * M
        ways = [1] + [0] * target
        for _ in range(k):
            pre = [0]
            for v in ways:
                pre.append(pre[-1] + v)
            ways = [pre[s + 1] - pre[max(0, s - top)] for s in range(target + 1)]
        counts.append(ways[target])
    for _ in range(k - 1):
        counts = [counts[i + 1] - counts[i] for i in range(len(counts) - 1)]
    bottom = L ** (k - 1)
    print(counts[0] % p * pow(bottom % p, -1, p) % p)


main()
