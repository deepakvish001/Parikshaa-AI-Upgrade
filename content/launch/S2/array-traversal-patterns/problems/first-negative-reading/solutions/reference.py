import sys


def first_negative(a):
    # Stop at the first reading below 0. Zero is not negative.
    for i in range(len(a)):
        if a[i] < 0:  # viz: check
            return i + 1  # viz: found
    return 0  # viz: none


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
