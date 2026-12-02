import sys

MOD = 1000000007


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for k in range(q):
        n = int(data[1 + k])
        # TODO: F(n) mod MOD
        out.append(0)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
