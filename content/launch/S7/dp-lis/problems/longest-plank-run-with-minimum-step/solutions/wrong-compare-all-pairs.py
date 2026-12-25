import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, d = data[0], data[1]
    a = data[2:]
    best = []
    for i in range(n):
        top = 0
        for j in range(i):
            if a[i] - a[j] >= d and best[j] > top:
                top = best[j]
        best.append(top + 1)
    print(max(best))


main()
