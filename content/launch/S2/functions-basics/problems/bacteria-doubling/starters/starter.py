import sys


def power(base, exp):
    # Return base multiplied by itself exp times, using a loop (no ** and no pow).
    # power(b, 0) must be 1.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        s, h = int(data[1 + 2 * k]), int(data[2 + 2 * k])
        out.append(str(s * power(2, h)))
    sys.stdout.write("\n".join(out) + "\n")


main()
