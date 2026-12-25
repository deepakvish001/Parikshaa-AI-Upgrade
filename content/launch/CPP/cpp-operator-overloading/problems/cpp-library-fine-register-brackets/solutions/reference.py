import sys


def main():
    lines = sys.stdin.read().split("\n")
    q = int(lines[0])
    reg = {}
    out = []
    for i in range(1, q + 1):
        p = lines[i].split()
        if p[0] == "add":
            reg[p[1]] = reg.get(p[1], 0) + int(p[2])
        elif p[0] == "set":
            reg[p[1]] = int(p[2])
        elif p[0] == "copy":
            reg[p[1]] = reg.get(p[2], 0)
        elif p[0] == "look":
            out.append(reg.get(p[1], 0))
        else:
            out.append(len(reg))
    out.append(len(reg))
    print("\n".join(map(str, out)))


main()
