import sys

sys.setrecursionlimit(20000)

digits = []  # the digits written so far for the current number


def write_reversed(n):
    # Append the digits of n to digits, last digit first, as text (keep every zero).
    # Use recursion (no loop). Base case: n < 10. Recursive case: last digit, then n // 10.
    # TODO: your code here
    return


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        digits.clear()
        write_reversed(n)
        out.append("".join(digits))
    sys.stdout.write("\n".join(out) + "\n")


main()
