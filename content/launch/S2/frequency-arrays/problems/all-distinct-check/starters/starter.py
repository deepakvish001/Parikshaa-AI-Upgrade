import sys

MAXV = 1000
cnt = [0] * (MAXV + 1)  # one count array for every round, made once


def all_distinct(a):
    # Return True if all values of this round are different, else False.
    # Leave every box of cnt at 0 again before you return.
    # TODO: your code here
    return False


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        a = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        out.append("YES" if all_distinct(a) else "NO")
    sys.stdout.write("\n".join(out) + "\n")


main()
