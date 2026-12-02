import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    pos = 1
    for _ in range(t):
        r, c = int(data[pos]), int(data[pos + 1])
        pos += 2
        if r == 1 and c == 1:
            out.append("0")
            continue
        # BUG: uses i * (r + j) for every board; with 1 column the column gcd is
        # (r + 1) * gcd(1..r) = r + 1, the same as the gcd of row 1
        for i in range(1, r + 1):
            out.append(" ".join(str(i * (r + j)) for j in range(1, c + 1)))
    sys.stdout.write("\n".join(out) + "\n")


main()
