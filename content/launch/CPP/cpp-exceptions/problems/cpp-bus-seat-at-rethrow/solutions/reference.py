import sys


def main():
    data = sys.stdin.read().split()
    r, q = int(data[0]), int(data[1])
    rows = data[2:2 + r]
    pos = 2 + r
    faults = 0
    out = []
    for _ in range(q):
        kind = data[pos]
        if kind == "1":
            row, seat = int(data[pos + 1]), int(data[pos + 2])
            pos += 3
            if not (1 <= row <= r and 1 <= seat <= len(rows[row - 1])):
                out.append("no such seat")
                faults += 1
            elif rows[row - 1][seat - 1] == "#":
                out.append("broken seat")
                faults += 1
            else:
                out.append("free" if rows[row - 1][seat - 1] == "." else "taken")
        else:
            out.append(("engine " if kind == "2" else "shout ") + data[pos + 1])
            faults += 1
            pos += 2
    out.append("faults %d" % faults)
    print("\n".join(out))


main()
