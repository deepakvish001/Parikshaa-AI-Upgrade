import sys


def first_negative(a):
    # Return the 1-based position of the first reading below 0, or 0 if there is none.
    # TODO: your code here
    return -1


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        a = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        out.append(str(first_negative(a)))
    sys.stdout.write("\n".join(out) + "\n")


main()
