import sys


def main():
    lines = sys.stdin.read().split("\n")
    q = int(lines[0])
    handles = []
    out = []
    for i in range(1, q + 1):
        p = lines[i].split()
        op = p[0]
        if op == "NEW":
            handles.append(({"name": p[1], "kg": int(p[2]), "label": "-"}, False))
            continue
        c, sealed = handles[int(p[1]) - 1]
        if op == "VIEW":
            handles.append((c, True))
        elif op == "ADD":
            if sealed:
                out.append("SEALED")
            else:
                c["kg"] = max(0, c["kg"] + int(p[2]))
                out.append(str(c["kg"]))
        elif op in ("KG", "NUM"):
            out.append(str(c["kg"]))
        elif op == "TEXT":
            out.append(c["name"])
        elif op == "PLUS":
            d = handles[int(p[2]) - 1][0]
            out.append(f'{c["name"]}:{c["kg"]}{d["name"]}:{d["kg"]}')
        elif op == "BIGGER":
            d = handles[int(p[2]) - 1][0]
            out.append("YES" if c["kg"] > d["kg"] else "NO")
        elif op == "KIND":
            out.append("[object Crate] YES " + ("YES" if c["kg"] >= 100 else "NO"))
        elif op == "MARK":
            if sealed:
                out.append("SEALED")
            else:
                c["label"] = p[2]
                out.append("OK")
        else:
            out.append(c["label"])
    print("\n".join(out))


main()
