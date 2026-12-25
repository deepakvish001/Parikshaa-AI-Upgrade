import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:n + 2]]
    low = -(1 << 60)
    for j in range(q):
        a[int(data[n + 2 + 2 * j]) - 1] = int(data[n + 3 + 2 * j])
        best = 0
        for start in range(3):
            f = [low, low, low]
            f[start] = 0
            for x in a:
                f = [max(f), f[0] + x, f[1] + x]
            best = max(best, f[start])
        print(best)


main()
