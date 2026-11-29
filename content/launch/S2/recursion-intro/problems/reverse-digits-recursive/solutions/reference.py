import sys

sys.setrecursionlimit(20000)

digits = []  # the digits written so far for the current number


def write_reversed(n):
    # Base case: one digit left. Write it, and the number is done.
    if n < 10:
        digits.append(str(n))  # viz: base
        return
    # Write the last digit first, then trust write_reversed(n // 10) for the rest.
    digits.append(str(n % 10))  # viz: last
    write_reversed(n // 10)


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        digits.clear()
        write_reversed(n)
        line = "".join(digits)
        out.append(line)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
