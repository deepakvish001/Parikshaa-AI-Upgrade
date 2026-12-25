import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    h = data[2:2 + n]
    for k in range(q):
        l, r = data[2 + n + 2 * k] - 1, data[3 + n + 2 * k] - 1
        total = 0
        for i in range(l, r):
            tallest = 0
            for j in range(i + 1, r + 1):
                if tallest < h[i] and tallest < h[j]:
                    total += 1
                tallest = max(tallest, h[j])
                if tallest >= h[i]:
                    break
        print(total)


main()
