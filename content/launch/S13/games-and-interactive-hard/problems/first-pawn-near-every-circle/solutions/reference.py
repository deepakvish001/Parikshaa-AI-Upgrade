import sys


FULL, SHORT, BROKEN = 0, 1, 2


def state(short, broken):
    if broken > 0 or short > 1:
        return BROKEN
    return FULL if short == 1 else SHORT


def first_circles(n, parent):
    # parent[i] is the circle joined to circle i with a smaller number, for i = 2..n.
    short = [0] * (n + 1)
    broken = [0] * (n + 1)
    down = [0] * (n + 1)
    for v in range(n, 1, -1):
        down[v] = state(short[v], broken[v])
        short[parent[v]] += down[v] == SHORT
        broken[parent[v]] += down[v] == BROKEN
    for v in range(2, n + 1):
        p = parent[v]
        up = state(short[p] - (down[v] == SHORT), broken[p] - (down[v] == BROKEN))
        short[v] += up == SHORT
        broken[v] += up == BROKEN  # viz: up
    return sum(1 for v in range(1, n + 1) if broken[v] == 0)


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(first_circles(n, [0, 0] + [int(x) for x in data[1:n]]))


main()
