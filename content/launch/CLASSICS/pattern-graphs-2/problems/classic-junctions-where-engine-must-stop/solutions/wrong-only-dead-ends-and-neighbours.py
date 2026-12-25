import sys


def safe_junctions(n, tracks):
    # tracks holds pairs (u, v). Return the safe junctions in increasing order.
    left = [0] * (n + 1)
    back = [[] for _ in range(n + 1)]
    for u, v in tracks:
        left[u] += 1
        back[v].append(u)
    dead = [left[j] == 0 for j in range(n + 1)]
    bad = [False] * (n + 1)
    for u, v in tracks:
        if not dead[v]:
            bad[u] = True
    return [j for j in range(1, n + 1) if not bad[j]]


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    tracks = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    found = safe_junctions(n, tracks)
    print(len(found))
    print(*found)


main()
