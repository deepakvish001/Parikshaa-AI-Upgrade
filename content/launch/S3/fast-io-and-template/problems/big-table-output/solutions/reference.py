import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    a = [int(t) for t in data[2:2 + n]]
    b = [int(t) for t in data[2 + n:2 + n + m]]
    for i in range(n):
        row = []
        for j in range(m):
            v = a[i] * b[j]
            row.append(str(v))                                                 # viz: cell
        # 1 space between the values, 1 line per carton size.
        out.append(" ".join(row))                                              # viz: row
    # The whole table (up to about 840 KB) is written once.
    sys.stdout.write("\n".join(out) + "\n")


main()
