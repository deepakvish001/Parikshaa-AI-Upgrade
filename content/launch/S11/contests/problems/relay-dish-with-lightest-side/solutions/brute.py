import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    w = [0] + [int(x) for x in data[1:n + 1]]
    dish = data[n + 1]
    near = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        u, v = int(data[n + 2 + 2 * i]), int(data[n + 3 + 2 * i])
        near[u].append(v)
        near[v].append(u)
    best = None
    for s in range(1, n + 1):
        if dish[s - 1] != "1":
            continue
        worst = 0
        for first in near[s]:
            total, stack = 0, [(first, s)]
            while stack:
                x, p = stack.pop()
                total += w[x]
                for y in near[x]:
                    if y != p:
                        stack.append((y, x))
            worst = max(worst, total)
        if best is None or (worst, s) < best:
            best = (worst, s)
    print(best[1], best[0])


main()
