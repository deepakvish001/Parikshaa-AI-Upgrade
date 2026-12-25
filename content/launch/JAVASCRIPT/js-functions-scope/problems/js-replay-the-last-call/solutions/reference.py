import sys


def main():
    lines = sys.stdin.read().split("\n")
    a, b = lines[0].split()
    names = {"A": a, "B": b}
    last = [None, None]
    clock = 0
    out = []

    def roll(who, args):
        nonlocal clock
        if len(args) >= 2 and args[1] != "-":
            stamp = args[1]
        else:
            clock += 1
            stamp = str(clock)
        parts = [names.get(who, "nobody"), args[0], stamp, str(len(args))] + args[2:]
        out.append(" ".join(parts))

    for i in range(int(lines[1])):
        p = lines[2 + i].split()
        if p[0] == "rename":
            names[p[1]] = p[2]
        elif p[0] == "call":
            r = int(p[1])
            last[r] = (p[2], p[4:])
            roll(*last[r])
        elif last[int(p[1])] is None:
            out.append("NOTHING")
        else:
            roll(*last[int(p[1])])
    print("\n".join(out))


main()
