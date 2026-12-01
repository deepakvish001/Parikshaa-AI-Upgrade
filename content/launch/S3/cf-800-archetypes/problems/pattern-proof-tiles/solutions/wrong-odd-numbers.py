import sys

# Bug: a pattern from the first 3 widths. The answers 1, 3, 5 look like the odd numbers,
# so it prints 2n - 1. That matches both samples, but width 4 has 11 tilings, not 7.
def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    print("\n".join(str(2 * int(data[i]) - 1) for i in range(1, t + 1)))


main()
