import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    rows = []
    for i in range(n):
        start = int(data[1 + 3 * i])
        end = int(data[2 + 3 * i])
        name = data[3 + 3 * i].decode()
        # The key is (start, length, name): a tuple compares field by field, all small first.
        rows.append((start, end - start, name))   # viz: read
    rows.sort()   # viz: sort
    for start, length, name in rows:
        out.append(name)   # viz: emit
    sys.stdout.write("\n".join(out) + "\n")


main()
