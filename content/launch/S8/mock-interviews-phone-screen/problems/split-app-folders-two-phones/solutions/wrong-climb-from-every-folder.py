import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    up = [0, 0] + [int(x) for x in data[1:n]]
    size = [0] + [int(x) for x in data[n:]]
    under = [0] * (n + 1)
    for v in range(1, n + 1):
        at = v
        while at:
            under[at] += size[v]
            at = up[at]
    difference, folder = min((abs(under[1] - 2 * under[v]), v) for v in range(2, n + 1))
    print(folder, difference)


main()
