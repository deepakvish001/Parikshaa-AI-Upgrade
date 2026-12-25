import sys


def first_lane(n, k, m, kind, a, b):
    # kind[i] for stalls 1..n, lane j joins a[j] and b[j] (j = 0..m-1). Return the number of opened lanes or -1.
    if k == 1:
        return 0
    up = list(range(n + 1))
    sold = [{kind[i]} for i in range(n + 1)]

    def root(x):
        while up[x] != x:
            up[x] = up[up[x]]
            x = up[x]
        return x

    for j in range(m):
        x, y = root(a[j]), root(b[j])
        if x == y:
            continue  # viz: same
        if len(sold[x]) < len(sold[y]):
            x, y = y, x
        up[y] = x
        sold[x] |= sold[y]  # viz: join
        if len(sold[x]) == k:
            return j + 1
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, m = data[0], data[1], data[2]
    kind = [0] + data[3:3 + n]
    rest = data[3 + n:]
    print(first_lane(n, k, m, kind, rest[0::2], rest[1::2]))


main()
