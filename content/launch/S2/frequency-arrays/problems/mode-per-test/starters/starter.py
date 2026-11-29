import sys

MAXV = 100000
cnt = [0] * (MAXV + 1)  # one box per sweet code, made once for all the days


def mode_of(a):
    # Return the code that appears most often in a (the smaller code on a tie).
    # Use cnt, and before you return, set back to 0 only the boxes this day used.
    # TODO: your code here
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
        out.append(str(mode_of(a)))
    sys.stdout.write("\n".join(out) + "\n")


main()
