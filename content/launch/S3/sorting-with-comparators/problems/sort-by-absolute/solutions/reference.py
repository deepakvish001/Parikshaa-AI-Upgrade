import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    rows = []
    for i in range(n):
        value = int(data[1 + i])
        # Size first; for the same size the negative one is the smaller value, so (abs, value) works.
        rows.append((abs(value), value))   # viz: read
    rows.sort()   # viz: sort
    for size, value in rows:
        out.append(value)   # viz: emit
    sys.stdout.write(" ".join(map(str, out)) + "\n")


main()
