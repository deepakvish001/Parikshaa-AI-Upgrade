import sys


def main():
    import sys
    lines = sys.stdin.read().split("\n")
    k, q = map(int, lines[0].split())
    boards = {"p": [], "o": []}
    clock = 0
    out = []

    def put(which, name, w):
        nonlocal clock
        clock += 1
        entry = (-w, clock, name)
        rows = sorted(boards[which] + [entry])[:k]
        boards[which] = rows
        return entry in rows

    def text(entry):
        return f"{entry[2]}:{-entry[0]}"

    for n in range(1, q + 1):
        p = lines[n].split()
        if p[0] in ("pumpkin", "melon"):
            ok = put("p" if p[0] == "pumpkin" else "o", p[1], int(p[2]))
            out.append("yes" if ok else "no")
        elif p[0] == "merge":
            for entry in list(boards["p"]):
                put("o", entry[2], -entry[0])
            out.append(str(len(boards["o"])))
        elif p[0] == "show":
            out.append(" ".join(text(e) for e in boards[p[1]]) or "-")
        else:
            rows = boards[p[1]]
            out.append(text(rows.pop(0)) if rows else "-")
    print("\n".join(out))


main()
