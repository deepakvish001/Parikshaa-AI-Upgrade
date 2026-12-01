import sys


# Wrong: always prints two lines, so a bill that splits exactly prints
# "0 friends pay ..." first, a line the statement says not to print.
def split_bill(T, n):
    base = T // n
    r = T % n
    return [f"{r} friends pay {base + 1}", f"{n - r} friends pay {base}"]


T, n = map(int, sys.stdin.read().split())
print("\n".join(split_bill(T, n)))
