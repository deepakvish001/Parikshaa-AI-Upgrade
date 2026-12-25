import sys


def evening_ride(n, k, parent, length):
    # place i (2..n) is joined to parent[i] by a road of length[i]. Return the value modulo 10**9 + 7.
    mod = 10**9 + 7
    size = [1] * (n + 1)
    for i in range(n, 1, -1):
        size[parent[i]] += size[i]
    share = pow(n, mod - 2, mod)
    roads = 0
    depth = [0] * (n + 1)
    for i in range(2, n + 1):
        depth[i] = depth[parent[i]] + length[i]
        value = 1
        for _ in range(k):
            value = value * (n - size[i]) * share % mod
        needed = 1 - value
        roads = (roads + length[i] * needed) % mod  # viz: road
    farthest = 0
    below = 0
    for count, d in enumerate(sorted(depth[1:]), 1):
        here = pow(count * share, k, mod)
        farthest = (farthest + d * (here - below)) % mod  # viz: far
        below = here
    return (2 * roads - farthest) % mod


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    parent = [0, 0] + data[2::2]
    length = [0, 0] + data[3::2]
    print(evening_ride(n, k, parent, length))


main()
