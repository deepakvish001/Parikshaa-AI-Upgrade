import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, g, d = data[:3]
    s = data[3:]
    best = []
    for i in range(n):
        top = 1
        for j in range(0, i - g + 1):
            if 0 < s[i] - s[j] <= d:
                top = max(top, best[j] + 1)
        best.append(top)
    print(max(best))


main()
