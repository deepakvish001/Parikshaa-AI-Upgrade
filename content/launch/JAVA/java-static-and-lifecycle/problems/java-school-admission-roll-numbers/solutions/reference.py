import sys


def main():
    lines = sys.stdin.read().split("\n")
    names = []
    out = []
    for line in lines[1:int(lines[0]) + 1]:
        p = line.split()
        if p[0] == "join":
            names.append(p[1])
            out.append(str(len(names)))
        elif p[0] == "total":
            out.append(str(len(names)))
        else:
            k = int(p[1])
            out.append(f"{names[k - 1]} {k}" if k <= len(names) else "none")
    print("\n".join(out))


main()
