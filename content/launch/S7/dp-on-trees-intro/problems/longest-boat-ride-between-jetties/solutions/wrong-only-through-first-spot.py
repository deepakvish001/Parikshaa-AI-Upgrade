import sys


def longest_ride(n, parent, length, jetty):
    # parent[i], length[i] for i = 2..n; jetty[i] for i = 1..n.
    down = [0 if jetty[v] == 1 else -1 for v in range(n + 1)]
    best = 0
    for v in range(n, 1, -1):
        p = parent[v]
        reach = down[v] + length[v] if down[v] >= 0 else -1  # viz: join
        if p == 1 and reach >= 0 and down[p] >= 0:
            best = max(best, reach + down[p])
        down[p] = max(down[p], reach)
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    jetty = [0] + data[1:1 + n]
    parent = [0, 0] + data[1 + n:n + n]
    length = [0, 0] + data[n + n:]
    print(longest_ride(n, parent, length, jetty))


main()
