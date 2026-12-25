import sys


def fail(reason):
    print(reason)
    sys.exit(1)


def main():
    asked = open(sys.argv[1]).read().split()
    given = open(sys.argv[3]).read().split()
    sizes = [int(x) for x in asked[1:]]
    if len(given) != sum(sizes):
        fail("wrong number of values")
    at = 0
    for n in sizes:
        try:
            row = [int(x) for x in given[at : at + n]]
        except ValueError:
            fail("not an integer")
        at += n
        if any(v < 1 or v > n for v in row) or len(set(row)) != n:
            fail(f"not every weight from 1 to {n} exactly once")
        left = bytearray(n + 1)
        seen = 0
        turned = 0
        for v in row:
            reach = min(v - 1, n - v)
            if reach > 0:
                mask = (1 << reach) - 1
                above = (seen >> (v + 1)) & mask
                below = (turned >> (n - v + 1)) & mask
                if above != below:
                    fail(f"{v} is the average of two crates on its two sides")
            seen |= 1 << v
            turned |= 1 << (n - v)


main()
