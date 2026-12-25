import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    val = [0] * (n + 1)
    near = [[] for _ in range(n + 1)]
    for i in range(1, n + 1):
        val[i] = data[3 * i - 2]
        for c in (data[3 * i - 1], data[3 * i]):
            if c:
                near[i].append(c)
                near[c].append(i)
    best = None
    for start in range(1, n + 1):
        stack = [(start, 0, val[start])]
        while stack:
            v, back, total = stack.pop()
            if best is None or total > best:
                best = total
            for u in near[v]:
                if u != back:
                    stack.append((u, v, total + val[u]))
    print(best)


main()
