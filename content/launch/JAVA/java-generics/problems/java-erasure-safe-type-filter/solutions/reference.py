import sys


def main():
    import sys
    lines = sys.stdin.read().split("\n")
    q = int(lines[0])
    shelves = {"B": [], "C": [], "W": [], "I": []}
    names = {"B": "Book[]", "C": "Comic[]", "W": "String[]", "I": "Integer[]"}
    out = []
    for n in range(1, q + 1):
        p = lines[n].split()
        if p[0] == "add":
            kind = p[1]
            if kind == "book":
                item, takes = p[2] + ":" + p[3], "B"
            elif kind == "comic":
                item, takes = p[2] + ":" + p[3] + "*", "BC"
            elif kind == "note":
                item, takes = p[2], "W"
            elif kind == "num":
                item, takes = str(int(p[2])), "I"
            else:
                item, takes = None, ""
            for letter in takes:
                shelves[letter].append(item)
            out.append(takes or "-")
        elif p[0] == "all":
            held = shelves[p[1]]
            row = [names[p[1]], str(len(held))]
            if held:
                row += [held[0], held[-1]]
            out.append(" ".join(row))
        else:
            held = shelves[p[1]]
            at = int(p[2])
            out.append(held[at - 1] if at <= len(held) else "-")
    print("\n".join(out))


main()
