import sys


def solve(n, d, s):
    # TODO: d[i] is the difficulty of letter i (A = 0), s[i] is "1" if solved. Return the
    # upsolve list as letters separated by spaces, or "none".
    return ""


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        d = [int(x) for x in data[pos + 1:pos + 1 + n]]
        s = data[pos + 1 + n]
        pos += n + 2
        out.append(solve(n, d, s))
    sys.stdout.write("\n".join(out) + "\n")


main()
