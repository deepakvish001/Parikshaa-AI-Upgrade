import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    out = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v, w = data[2 + 3 * i:5 + 3 * i]
        out[u].append((v, w))

    def go(start, x, seen, total):
        for v, w in out[x]:
            if v == start:
                if total + w < 0:
                    return True
            elif v > start and v not in seen:
                if go(start, v, seen | {v}, total + w):
                    return True
        return False

    print("YES" if any(go(s, s, {s}, 0) for s in range(1, n + 1)) else "NO")


main()
