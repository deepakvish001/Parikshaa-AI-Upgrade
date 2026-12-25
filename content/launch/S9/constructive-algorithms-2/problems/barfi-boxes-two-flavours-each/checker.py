import sys


def fail(msg):
    print(msg)
    sys.exit(1)


def main():
    data = list(map(int, open(sys.argv[1]).read().split()))
    n, size = data[0], data[1]
    left = [0] + data[2:]
    try:
        out = list(map(int, open(sys.argv[3]).read().split()))
    except ValueError:
        fail("output has a token that is not a number")
    if len(out) != 3 * n:
        fail("expected exactly n lines of 3 numbers")
    for i in range(n):
        p, x, q = out[3 * i: 3 * i + 3]
        if not (1 <= p <= n and 1 <= q <= n and 1 <= x <= size):
            fail(f"box {i + 1} is out of range")
        left[p] -= x
        left[q] -= size - x
    if any(left):
        fail("some kind is not used exactly")


main()
