import sys


def solve(c):
    # TODO: c is the list of kinds of 1 garland; return its total thread length
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    p = 1
    out = []
    for _ in range(t):
        n = int(data[p])
        c = list(map(int, data[p + 1:p + 1 + n]))
        p += 1 + n
        solve(c)
        # TODO: append the answer of this garland to out
    sys.stdout.write("\n".join(out) + "\n")


main()
