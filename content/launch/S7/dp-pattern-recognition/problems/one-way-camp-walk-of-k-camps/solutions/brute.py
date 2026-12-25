import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    v = data[2:2 + n]
    rest = data[2 + n:]
    parent = [-1] + [rest[2 * i] - 1 for i in range(n - 1)]
    length = [0] + [rest[2 * i + 1] for i in range(n - 1)]
    best = None
    for mask in range(1 << (n - 1)):
        chosen = mask * 2 + 1
        if bin(chosen).count("1") != k:
            continue
        depth = [0] * n
        total = v[0]
        deepest = 0
        ok = True
        for i in range(1, n):
            if chosen >> i & 1:
                if not chosen >> parent[i] & 1:
                    ok = False
                    break
                depth[i] = depth[parent[i]] + length[i]
                deepest = max(deepest, depth[i])
                total += v[i] - 2 * length[i]
        if ok and (best is None or total + deepest > best):
            best = total + deepest
    print(best)


main()
