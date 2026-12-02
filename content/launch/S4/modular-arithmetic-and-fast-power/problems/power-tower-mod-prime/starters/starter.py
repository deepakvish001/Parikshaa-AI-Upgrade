import sys

MOD = 1000000007


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for k in range(q):
        a, b, c = int(data[1 + 3 * k]), int(data[2 + 3 * k]), int(data[3 + 3 * k])
        # TODO: a^(b^c) mod MOD
        out.append(0)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
