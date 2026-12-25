import sys


def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    people = n
    vaults = [{}, {}]
    out = []
    for k in range(q):
        w = lines[1 + n + k].split()
        if w[0] == "copy":
            people += 1
            continue
        v, i, pin = int(w[1]), int(w[2]), int(w[3])
        mine = vaults[v]
        if w[0] == "admit":
            if i in mine:
                out.append("ALREADY")
            else:
                mine[i] = {"pin": pin, "notes": []}
                out.append("OK")
            continue
        r = mine.get(i)
        if r is None:
            out.append("UNKNOWN")
        elif r["pin"] != pin:
            out.append("DENIED")
        elif w[0] == "write":
            r["notes"].append(w[4])
            out.append("OK")
        elif w[0] == "read":
            notes = r["notes"]
            out.append(f"{len(notes)} {notes[-1]}" if notes else "EMPTY")
        elif w[0] == "pin":
            r["pin"] = int(w[4])
            out.append("OK")
        elif w[0] == "drop":
            del mine[i]
            out.append(str(len(r["notes"])))
        elif i in vaults[1 - v]:
            out.append("ALREADY")
        else:
            vaults[1 - v][i] = mine.pop(i)
            out.append("OK")
    out.append("open 0")
    print("\n".join(out))


main()
