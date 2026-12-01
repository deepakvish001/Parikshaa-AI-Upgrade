import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for c in range(t):
        n = int(data[pos])
        q = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        # TODO: an order of the tickets 1..n whose running maximum is q, or -1
        out.append("")
    sys.stdout.write("\n".join(out) + "\n")


main()
