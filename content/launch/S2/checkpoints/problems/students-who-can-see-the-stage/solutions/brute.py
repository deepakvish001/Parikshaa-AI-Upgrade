import sys


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n, p, s = data[0], data[1], data[2]
    h = data[3:3 + n]
    for i in range(n):
        if i >= n - p:
            h[i] += s
    print(sum(1 for i in range(n) if all(h[j] < h[i] for j in range(i))))


main()
