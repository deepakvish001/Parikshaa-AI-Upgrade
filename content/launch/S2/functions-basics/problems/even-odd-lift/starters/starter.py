import sys


def is_even(n):
    # Return True if n is even, False if n is odd. n can be negative.
    # TODO: your code here
    return False


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        floor = int(data[1 + k])
        out.append("EVEN" if is_even(floor) else "ODD")
    sys.stdout.write("\n".join(out) + "\n")


main()
