import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    # A tuple (x, y) compares by x, then by y, and == compares both fields.
    pts = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
    pts.sort()   # viz: sort
    pairs = 0
    start = 0   # the first point of the current run of equal points
    for i in range(1, n + 1):
        if i == n or pts[i] != pts[start]:
            x, y = pts[start]
            f = i - start
            pairs += f * (f - 1) // 2   # viz: run
            start = i
    sys.stdout.write(f"{pairs}\n")


main()
