import sys


def main():
    data = sys.stdin.read().split("\n")
    n, q = map(int, data[0].split())
    coaches = []
    total = 0
    for line in data[1:n + 1]:
        part = line.split()
        kind, rows = part[0], int(part[1])
        extra = int(part[2]) if kind != "C" else 0
        first = {"C": rows * 4, "S": 0, "H": rows * 5}[kind]
        cap = {"C": rows * 4, "S": rows * 6 + extra, "H": rows * 5 - extra}[kind]
        coaches.append([kind, rows, first, cap])
        total += cap - first
    out = []
    for line in data[n + 1:n + q + 1]:
        part = line.split()
        if part[0] == "g":
            out.append(str(total))
            continue
        c = coaches[int(part[1]) - 1]
        if part[0] == "s":
            out.append(f"{c[2]} {c[3]}")
        elif c[0] != "C":
            x = int(part[2])
            new = c[1] * 6 + x if c[0] == "S" else c[1] * 5 - x
            total += new - c[3]
            c[3] = new
    print("\n".join(out))


main()
