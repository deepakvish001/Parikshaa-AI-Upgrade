import sys


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    faulty = data[3]
    out = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v, w = int(data[4 + 3 * i]), int(data[5 + 3 * i]), int(data[6 + 3 * i])
        out[u].append((v, w))
    never = float("inf")
    value = [[never] * (k + 1) for _ in range(n + 1)]
    value[n] = [0] * (k + 1)
    changed = True
    while changed:
        changed = False
        for u in range(1, n):
            if not out[u]:
                continue
            for j in range(k + 1):
                if faulty[u - 1] == "0":
                    new = min(w + value[v][j] for v, w in out[u])
                else:
                    new = max(w + value[v][j] for v, w in out[u])
                    if j > 0:
                        new = min(new, min(w + value[v][j - 1] for v, w in out[u]))
                if new < value[u][j]:
                    value[u][j] = new
                    changed = True
    best = value[1][k]
    print(-1 if best == never else best)


main()
