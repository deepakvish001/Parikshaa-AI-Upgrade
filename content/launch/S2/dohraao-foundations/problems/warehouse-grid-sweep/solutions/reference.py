import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    pos = 2
    # One sweep over the grid fills both kinds of totals. Box 0 is unused: rows are 1..n, columns 1..m.
    row_total = [0] * (n + 1)
    col_total = [0] * (m + 1)
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            x = int(data[pos])
            pos += 1
            row_total[i] += x
            col_total[j] += x  # viz: add
    q = int(data[pos])
    pos += 1
    out = []
    for _ in range(q):
        kind = data[pos].decode()
        idx = int(data[pos + 1])
        pos += 2
        # Every query is now one lookup in a saved total.
        if kind == "R":
            answer = row_total[idx]
        else:
            answer = col_total[idx]
        out.append(str(answer))  # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
