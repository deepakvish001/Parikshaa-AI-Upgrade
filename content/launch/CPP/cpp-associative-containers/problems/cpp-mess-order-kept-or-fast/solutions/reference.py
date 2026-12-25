import sys
from bisect import bisect_left, bisect_right, insort


def main():
    lines = sys.stdin.read().split("\n")
    owed = {}
    names = []
    out = []
    for i in range(1, int(lines[0]) + 1):
        w = lines[i].split()
        if w[0] == "1":
            if w[1] not in owed:
                owed[w[1]] = 0
                insort(names, w[1])
            owed[w[1]] += int(w[2])
        elif w[0] == "2":
            out.append(str(owed.get(w[1], 0)))
        elif w[0] == "3":
            if w[1] in owed:
                del owed[w[1]]
                names.pop(bisect_left(names, w[1]))
                out.append("yes")
            else:
                out.append("no")
        elif w[0] == "4":
            at = bisect_right(names, w[1])
            out.append(names[at] if at < len(names) else "none")
        else:
            out.append(str(len(names)))
    print("\n".join(out))


main()
