import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, q, k = data[0], data[1], data[2]
    parent = [0, 0] + data[3:3 + n - 1]
    sacks = [0] + data[2 + n:2 + 2 * n]
    at = 2 + 2 * n
    out = []
    for _ in range(q):
        if data[at] == 1:
            sacks[data[at + 1]] = data[at + 2]
            at += 3
            continue
        v = data[at + 1]
        at += 2
        total = 0
        for u in range(1, n + 1):
            walk, steps = u, 0
            while walk != v and walk != 0:
                walk = parent[walk]
                steps += 1
            if walk == v and ((steps + k - 1) // k) % 2 == 1:
                total ^= sacks[u]
        out.append("A" if total else "B")
    print("".join(out))


main()
