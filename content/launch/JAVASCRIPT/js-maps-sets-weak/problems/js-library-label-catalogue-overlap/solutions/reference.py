import sys


def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    copies = {}
    labels = {}
    empty = set()
    out = []
    for line in lines[2:2 + q]:
        w = line.split()
        if w[0] == "T":
            held = copies.setdefault(w[2], set())
            out.append("no" if w[1] in held else "yes")
            held.add(w[1])
            labels.setdefault(w[1], set()).add(w[2])
        elif w[0] == "U":
            held = copies.get(w[2], empty)
            if w[1] in held:
                held.remove(w[1])
                labels[w[1]].remove(w[2])
                out.append("yes")
            else:
                out.append("no")
        elif w[0] == "W":
            mine = labels.pop(w[1], empty)
            for label in mine:
                copies[label].remove(w[1])
            out.append(str(len(mine)))
        elif w[0] == "C":
            x = copies.get(w[1], empty)
            y = copies.get(w[2], empty)
            both = len(x & y)
            out.append(f"{both} {len(x) - both} {len(x) + len(y) - both}")
        else:
            out.append(str(len(labels.get(w[1], empty) & labels.get(w[2], empty))))
    print("\n".join(out))


main()
