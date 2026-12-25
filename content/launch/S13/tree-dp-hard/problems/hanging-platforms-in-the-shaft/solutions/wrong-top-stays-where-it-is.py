import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    depth = [0] + data[1:n + 1]
    total = 0
    for i in range(2, n + 1):
        p, low, high = data[n + 1 + 3 * (i - 2):n + 4 + 3 * (i - 2)]
        now = min(max(depth[i], depth[p] + low), depth[p] + high)
        total += abs(now - depth[i])
        depth[i] = now
    print(total)


main()
