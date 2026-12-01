import sys


def to_number(s):
    # Build the number digit by digit: shift what we have one place left, then add the new digit.
    n = 0
    for c in s:
        d = ord(c) - ord("0")
        n = n * 10 + d  # viz: digit
    return n


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(1, t + 1):
        n = to_number(data[k].decode())
        out.append(f"{n} {n + 1}")
    sys.stdout.write("\n".join(out) + "\n")


main()
