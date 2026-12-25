import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    pipes = [data[2 + 4 * i:6 + 4 * i] for i in range(m)]
    trees = []
    for kind in (0, 1):
        group = list(range(n + 1))

        def top(x):
            while group[x] != x:
                group[x] = group[group[x]]
                x = group[x]
            return x

        kept = []
        for u, v, c, s in sorted((p for p in pipes if p[3] == kind), key=lambda p: p[2]):
            a, b = top(u), top(v)
            if a != b:
                group[a] = b
                kept.append(c)
        trees.append(kept)
    plastic, steel = trees
    answers = [-1] * n
    for k in range(n):
        need = n - 1 - k
        if k <= len(steel) and need <= len(plastic):
            answers[k] = sum(steel[:k]) + sum(plastic[:need])
    print(*answers)


main()
