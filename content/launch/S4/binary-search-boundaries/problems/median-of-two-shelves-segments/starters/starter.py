import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    A = [int(x) for x in data[3:3 + n]]           # shelf A, sorted prices
    B = [int(x) for x in data[3 + n:3 + n + m]]   # shelf B, sorted prices
    out = []
    pos = 3 + n + m
    for _ in range(q):
        l1, r1, l2, r2 = (int(x) for x in data[pos:pos + 4])
        pos += 4
        # TODO: the lower middle price of A[l1..r1] and B[l2..r2] together, and how many packets have it
        out.append("0 0")
    sys.stdout.write("\n".join(out) + "\n")


main()
