import sys


def shortest_ride(n, parent, length, drops):
    # parent[i] and length[i] describe the lane above junction i, for i = 2..n
    need = [False] * (n + 1)
    depth = [0] * (n + 1)
    for i in range(2, n + 1):
        depth[i] = depth[parent[i]] + length[i]
    far = 0
    for x in drops:
        need[x] = True
        far = max(far, depth[x])
    lanes = 0
    for i in range(n, 1, -1):
        if need[i]:
            need[parent[i]] = True
            lanes += length[i]  # viz: lane
    return 2 * lanes - far


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    parent = [0, 0] + data[2:2 * n:2]
    length = [0, 0] + data[3:2 * n:2]
    print(shortest_ride(n, parent, length, data[2 * n:2 * n + k]))


main()
