import sys


def is_even(n):
    # Even means the remainder by 2 is 0. Compare with 0, never with 1:
    # 0 is the same remainder for positive and negative numbers.
    return n % 2 == 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        floor = int(data[1 + k])
        even = is_even(floor)  # viz: check
        lift = "EVEN" if even else "ODD"
        out.append(lift)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
