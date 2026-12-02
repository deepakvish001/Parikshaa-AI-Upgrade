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
            out.append("0")   # viz: zero
            continue
        for i in range(1, r + 1):
            row = []
            for j in range(1, c + 1):
                if c == 1:
                    # 1 column: the rows get the badges 2..r+1, the column gets gcd(2, 3, ...) = 1
                    val = i + 1
                    row.append(val)   # viz: column
                else:
                    # row i gets the badge i, column j gets the badge r + j
                    val = i * (r + j)
                    row.append(val)   # viz: cell
            out.append(" ".join(map(str, row)))
    sys.stdout.write("\n".join(out) + "\n")


main()
