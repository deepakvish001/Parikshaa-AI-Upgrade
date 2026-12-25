import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    parent = [0, 0] + [int(x) for x in data[1:n]]
    length = [0, 0] + [int(x) for x in data[n : 2 * n - 1]]
    reach = [0] + [int(x) for x in data[2 * n - 1 :]]
    out = []
    for u in range(1, n + 1):
        v, walked, heard = u, 0, 0
        while v:
            if reach[v] >= walked:
                heard += 1
            walked += length[v]
            v = parent[v]
        out.append(heard)
    print(*out)


main()
