import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[0], data[1], data[2]
    out = [[] for _ in range(n + 1)]
    for i in range(m):
        out[data[3 + 2 * i]].append(data[4 + 2 * i])
    for j in range(q):
        s, k = data[3 + 2 * m + 2 * j], data[4 + 2 * m + 2 * j]
        current = frozenset([s])
        seen = {}
        history = []
        step = 0
        while step < k and current not in seen:
            seen[current] = step
            history.append(current)
            current = frozenset(v for u in current for v in out[u])
            step += 1
        if step < k:
            start = seen[current]
            current = history[start + (k - start) % (step - start)]
        print(len(current))


main()
