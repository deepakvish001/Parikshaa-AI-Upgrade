import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    rows = []
    for i in range(n):
        digits = data[1 + i]
        value = int(digits)
        # The key is computed once per number: the bytes of "507" are 53, 48, 55; minus 48 each.
        key = sum(digits) - 48 * len(digits)
        rows.append((key, value))   # viz: read
    rows.sort()   # viz: sort
    for key, value in rows:
        out.append(value)   # viz: emit
    sys.stdout.write(" ".join(map(str, out)) + "\n")


main()
