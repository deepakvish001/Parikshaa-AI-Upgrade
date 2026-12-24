import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, lo, hi = data[:3]
    h = data[3:]
    best = []
    for i in range(n):
        top = 0
        for j in range(i):
            if lo <= h[i] - h[j] <= hi:
                top = max(top, best[j])
        best.append(top + 1)
    print(max(best))


main()
