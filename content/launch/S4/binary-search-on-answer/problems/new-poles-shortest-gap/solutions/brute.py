import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    p = [int(x) for x in data[2:2 + n]]
    # Try every largest gap x = 1, 2, 3, ...; for each, place poles greedily: walk each gap and
    # put a new pole x mm after the last pole while the next old pole is more than x away.
    x = 1
    while True:
        used = 0
        for i in range(n - 1):
            last = p[i]
            while p[i + 1] - last > x:
                last += x
                used += 1
        if used <= k:
            print(x)
            return
        x += 1


main()
