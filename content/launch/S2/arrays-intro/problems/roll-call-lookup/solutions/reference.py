import sys


def mark_of(a, r):
    # Roll numbers start at 1, boxes start at 0, so roll r lives in box r - 1.
    return a[r - 1]


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [0] * n
    for i in range(n):
        a[i] = int(data[1 + i])
    q = int(data[1 + n])
    pos = 2 + n
    for _ in range(q):
        r = int(data[pos])
        pos += 1
        ans = mark_of(a, r)
        sys.stdout.write(str(ans) + "\n")  # viz: ask


main()
