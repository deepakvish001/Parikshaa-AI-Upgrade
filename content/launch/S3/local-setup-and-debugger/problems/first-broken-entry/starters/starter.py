import sys


def solve(entries):
    # TODO: return the output lines: "ALL OK" or "BROKEN i", the number of open accounts,
    # then 1 line "x balance" per account, in increasing order of x.
    # Each entry is a tuple (op, x, y, v); y and v are 0 when the entry has no such value.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    entries = []
    p = 1
    for _ in range(n):
        op = data[p].decode()
        if op == "O":
            entries.append((op, int(data[p + 1]), 0, 0))
            p += 2
        elif op == "T":
            entries.append((op, int(data[p + 1]), int(data[p + 2]), int(data[p + 3])))
            p += 4
        else:
            entries.append((op, int(data[p + 1]), 0, int(data[p + 2])))
            p += 3
    sys.stdout.write("\n".join(solve(entries)) + "\n")


main()
