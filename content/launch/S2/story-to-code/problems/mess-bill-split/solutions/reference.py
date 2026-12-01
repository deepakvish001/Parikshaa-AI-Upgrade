import sys


def split_bill(T, n):
    # Everyone pays the same base share; the leftover rupees go one each to the first r friends.
    base = T // n  # viz: base
    r = T % n  # viz: extra
    if r > 0:
        lines = [""] * 2
        lines[0] = f"{r} friends pay {base + 1}"  # viz: more
        lines[1] = f"{n - r} friends pay {base}"  # viz: rest
    else:
        lines = [""] * 1
        lines[0] = f"{n} friends pay {base}"  # viz: rest
    # Check (step 4): the shares add back to the whole bill.
    paid = r * (base + 1) + (n - r) * base  # viz: check
    return lines


def main():
    data = sys.stdin.buffer.read().split()
    T, n = int(data[0]), int(data[1])
    lines = split_bill(T, n)
    sys.stdout.write("\n".join(lines) + "\n")


main()
