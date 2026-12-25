import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    h = [int(x) for x in data[2:2 + n]]
    for w in data[2 + n:2 + n + q]:
        w = int(w)
        first = last = 0
        for i in range(n):
            if h[i] > w:
                if first == 0:
                    first = i + 1
                last = i + 1
        print(first, last)


main()
