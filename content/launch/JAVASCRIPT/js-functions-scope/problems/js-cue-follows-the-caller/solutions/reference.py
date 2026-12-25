import sys


def main():
    lines = sys.stdin.read().split("\n")
    a, b = lines[0].split()
    names = {"A": a, "B": b}
    made = []
    out = []
    for i in range(int(lines[1])):
        p = lines[2 + i].split()
        if p[0] == "make":
            made.append((p[1], p[3:]))
        elif p[0] == "rename":
            names[p[1]] = p[2]
        else:
            owner, first = made[int(p[1]) - 1]
            second = p[4:]
            name = names.get(owner, "nobody")
            out.append(" ".join([name, f"{len(first)}+{len(second)}:"] + first + second))
    print("\n".join(out))


main()
