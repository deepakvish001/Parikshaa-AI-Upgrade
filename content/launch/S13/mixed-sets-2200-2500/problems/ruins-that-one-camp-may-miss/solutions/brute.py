import sys


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n, q = data[0], data[1]
    beside = [[] for _ in range(n + 1)]
    at = 2
    for _ in range(n - 1):
        u, v = data[at], data[at + 1]
        beside[u].append(v)
        beside[v].append(u)
        at += 2
    for _ in range(q):
        k = data[at]
        at += 1
        helpers = [0] * (n + 1)
        for _ in range(k):
            camp, reach = data[at], data[at + 1]
            at += 2
            found = {camp}
            ring = [camp]
            for _ in range(reach):
                ring = [v for u in ring for v in beside[u] if v not in found]
                if not ring:
                    break
                found.update(ring)
            for u in found:
                helpers[u] += 1
        print(sum(1 for u in range(1, n + 1) if helpers[u] >= k - 1))


main()
