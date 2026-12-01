import sys


def side(n, e):
    # TODO: return the largest x with x^e <= n (n can be as large as 2^63 - 1)
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for i in range(q):
        n = int(data[1 + 2 * i])
        e = int(data[2 + 2 * i])
        out.append(str(side(n, e)))
    sys.stdout.write("\n".join(out) + "\n")


main()
