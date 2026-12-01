import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    h = [int(x) for x in data[2:2 + n]]
    # TODO: prepare what you need from h here
    out = []
    for k in range(q):
        x = int(data[2 + n + k])
        res = []   # TODO: the board numbers (1-based) that show x, in increasing order
        out.append(" ".join(map(str, res)) if res else "-1")
    sys.stdout.write("\n".join(out) + "\n")


main()
