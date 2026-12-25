import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    reach = data[2:n + 2]
    parent = [0, 0] + data[n + 2:2 * n + 1]
    at = 2 * n + 1
    for i in range(q):
        u, v, c = data[at + 3 * i: at + 3 * i + 3]
        path = []
        while u != v:
            if u < v:
                u, v = v, u
            path.append(reach[u - 1])
            u = parent[u]
        path.append(reach[u - 1])
        path.sort(reverse=True)
        h = 0
        while h < len(path) and path[h] >= c * (h + 1):
            h += 1
        print(h)


main()
