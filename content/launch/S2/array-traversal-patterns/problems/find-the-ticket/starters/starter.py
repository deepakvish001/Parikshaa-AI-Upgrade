import sys


def find_ticket(a, x):
    # Return the position (1 for box 0, 2 for box 1, ...) of the FIRST coupon in a
    # with number x, or -1 if no coupon has it.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    q = int(data[1 + n])
    out = []
    for k in range(q):
        x = int(data[2 + n + k])
        out.append(str(find_ticket(a, x)))
    sys.stdout.write("\n".join(out) + "\n")


main()
