import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a = data[1:n + 1]
    b = data[n + 1:]
    best = None
    for drop in range(n):
        weigh = write = 0
        for i in range(n):
            if i == drop:
                continue
            weigh += a[i]
            write = max(write, weigh) + b[i]
        if best is None or write < best[0]:
            best = (write, drop + 1)
    print(*best)


main()
