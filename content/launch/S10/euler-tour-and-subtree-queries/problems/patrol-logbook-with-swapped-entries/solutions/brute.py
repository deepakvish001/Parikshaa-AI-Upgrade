import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    parent = [0, 0] + [int(x) for x in data[2 : n + 1]]
    log = [int(x) for x in data[n + 1 : 2 * n + 1]]
    for k in range(q):
        i, j = int(data[2 * n + 1 + 2 * k]) - 1, int(data[2 * n + 2 + 2 * k]) - 1
        log[i], log[j] = log[j], log[i]
        path = [1]
        good = log[0] == 1
        for v in log[1:]:
            if not good:
                break
            while path and path[-1] != parent[v]:
                path.pop()
            if path:
                path.append(v)
            else:
                good = False
        print("YES" if good else "NO")


main()
