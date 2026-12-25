import sys


def main():
    d = sys.stdin.read().split()
    n, q = int(d[0]), int(d[1])
    state = [0] + [int(ch) for ch in d[2]]
    up = [0, 0] + [int(x) for x in d[3:n + 2]]
    at = n + 2
    for _ in range(q):
        kind, v = d[at], int(d[at + 1])
        at += 2
        inside = [False] * (n + 1)
        inside[v] = True
        for u in range(v + 1, n + 1):
            inside[u] = inside[up[u]]
        if kind == "1":
            for u in range(v, n + 1):
                if inside[u]:
                    state[u] ^= 1
            continue
        total = 0
        for u in range(v, n + 1):
            if inside[u] and state[u] and not (u != v and state[up[u]]):
                total += 1
        print(total)


main()
