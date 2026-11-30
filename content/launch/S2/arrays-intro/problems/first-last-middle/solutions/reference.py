import sys


def first_mark(a):
    # The first box is always box 0.
    return a[0]  # viz: first


def last_mark(a):
    # An array of size n has boxes 0..n - 1, so the last box is n - 1.
    n = len(a)
    return a[n - 1]  # viz: last


def middle_mark(a):
    # (n - 1) // 2: the exact middle for odd n, the left one of the two middle boxes for even n.
    n = len(a)
    mid = (n - 1) // 2
    return a[mid]  # viz: middle


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    pos = 1
    for _ in range(t):
        n = int(data[pos])
        a = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        out.append(f"{first_mark(a)} {last_mark(a)} {middle_mark(a)}")
    sys.stdout.write("\n".join(out) + "\n")


main()
