import sys


# Wrong: tests a[i] <= 0, so a reading of exactly 0 is taken as the first negative one.
def first_negative(a):
    for i in range(len(a)):
        if a[i] <= 0:
            return i + 1
    return 0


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
