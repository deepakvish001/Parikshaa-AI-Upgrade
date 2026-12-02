import sys

MOD = 1000000007


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [0] + [int(x) for x in data[2:2 + n]]   # a[1..n]
    # TODO: prepare what you need from a here
    out = []
    pos = 2 + n
    for _ in range(q):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        # TODO: the share of the farmers l..r, mod MOD
        out.append(0)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
