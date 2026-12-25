import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, x, y = data[:3]
    pairs = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(n)]
    cost = {v: 0 for v in range(pairs[0][0], pairs[0][1] + 1)}
    for low, high in pairs[1:]:
        new = {}
        for v in range(low, high + 1):
            for u, c in cost.items():
                if -y <= v - u <= x:
                    t = c + max(0, v - u)
                    if v not in new or t < new[v]:
                        new[v] = t
        cost = new
    print(min(cost.values()) if cost else -1)


main()
