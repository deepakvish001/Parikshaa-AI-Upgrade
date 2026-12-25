import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, L = data[0], data[1]
    p = data[2:]
    best = None
    for mask in range(1 << n):
        front, back = 0, 0
        for i in range(n):
            if mask >> i & 1:
                front = max(front, p[i])
            else:
                back = max(back, L - p[i])
        total = 2 * front + 2 * back
        if best is None or total < best:
            best = total
    print(best)


main()
