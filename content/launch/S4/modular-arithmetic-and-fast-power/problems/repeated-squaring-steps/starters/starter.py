import sys

MOD = 1000000007


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for i in range(q):
        x, k = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        # TODO: the side after k rounds, starting from side x
        out.append(0)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
