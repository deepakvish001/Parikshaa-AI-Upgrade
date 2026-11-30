import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    rows = []
    for i in range(n):
        l = int(data[1 + 2 * i])
        r = int(data[2 + 2 * i])
        # A tuple compares field by field: the end first, then -l (a later start first), then the number.
        rows.append((r, -l, i + 1))   # viz: read
    rows.sort()   # viz: sort
    for r, neg_l, num in rows:
        out.append(num)   # viz: emit
    sys.stdout.write(" ".join(map(str, out)) + "\n")


main()
