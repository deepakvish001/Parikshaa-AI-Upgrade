import sys


def main():
    data = sys.stdin.read().split()
    n, g, c = map(int, data[:3])
    r = [int(x) for x in data[3:3 + n]]
    k = data[3 + n:3 + 2 * n]
    best = None
    for j in range(n):
        for i in range(0, j - g + 1):
            if k[i] != k[j]:
                s = r[i] + r[j] - c * (j - i)
                if best is None or s > best[0]:
                    best = (s, i + 1, j + 1)
    if best is None:
        print("NONE")
    else:
        print(*best)


main()
