import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    edges = [data[2 + 3 * i:5 + 3 * i] for i in range(m)]
    answer = []
    for shut in range(m):
        best = [None] * (n + 1)
        best[1] = 0
        changed = True
        while changed:
            changed = False
            for i, (u, v, w) in enumerate(edges):
                if i == shut:
                    continue
                for a, b in ((u, v), (v, u)):
                    if best[a] is not None and (best[b] is None or best[a] + w < best[b]):
                        best[b] = best[a] + w
                        changed = True
        answer.append(-1 if best[n] is None else best[n])
    print(*answer)


main()
