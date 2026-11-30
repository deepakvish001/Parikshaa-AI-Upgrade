import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    c = [0] + [int(x) for x in data[2:2 + n]]   # c[1..n]
    # TODO: prepare what you need from c here
    out = []
    pos = 2 + n
    for _ in range(q):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        # TODO: the stock-days of the days l..r
        out.append(0)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
