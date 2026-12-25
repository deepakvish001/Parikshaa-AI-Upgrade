import sys


def main():
    data = sys.stdin.read().split()
    n, low, high, gap = (int(x) for x in data[:4])
    d = [int(x) for x in data[4::2]]
    c = [int(x) for x in data[5::2]]
    best = [0] * n
    for i in range(n):
        top = 0
        for j in range(0, i - gap):
            if low <= d[i] - d[j] <= high and best[j] > top:
                top = best[j]
        best[i] = top + c[i]
    print(max(best))


main()
