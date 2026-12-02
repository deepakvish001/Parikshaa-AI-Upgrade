import sys

MOD = 1000000007


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    # TODO: prepare what you need before the queries
    out = []
    for k in range(q):
        n, r = int(data[1 + 2 * k]), int(data[2 + 2 * k])
        # TODO: C(n, r) mod MOD
        out.append(0)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
