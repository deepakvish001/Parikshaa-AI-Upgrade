import sys


def ncr(n, r):
    # Return C(n, r): the number of ways to pick r players out of n.
    # Tip: do not compute big factorials. Build it step by step: c = c * (n - i) // (i + 1).
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n, r = int(data[1 + 2 * k]), int(data[2 + 2 * k])
        out.append(str(ncr(n, r)))
    sys.stdout.write("\n".join(out) + "\n")


main()
