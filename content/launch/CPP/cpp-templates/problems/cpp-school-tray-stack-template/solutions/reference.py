import sys


def main():
    lines = sys.stdin.read().split("\n")
    trays = [None, [], [], [], []]
    out = []
    for i in range(1, int(lines[0]) + 1):
        p = lines[i].split()
        tray = trays[int(p[0])]
        if p[1] == "push":
            tray.append(p[2])
        elif p[1] == "count":
            out.append(str(len(tray)))
        elif not tray:
            out.append("empty")
        elif p[1] == "take":
            out.append(tray.pop())
        elif p[1] == "look":
            out.append(tray[-1])
        else:
            out.append(" ".join(tray[::-1]))
    if out:
        print("\n".join(out))


main()
