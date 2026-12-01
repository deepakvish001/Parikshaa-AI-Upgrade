import sys


def run_script(cmds):
    # Array pool: box i has val[i] and nxt[i]. Box 0 is never used, so 0 plays the role of null.
    val = [0]
    nxt = [0]
    var = {}  # variable name -> the box it points to (0 = null)
    out = []
    for line in cmds:
        p = line.split()
        if p[0] == "print":
            name = p[1]
            box = var[name]
            vals = []
            while box != 0:
                vals.append(str(val[box]))
                box = nxt[box]
            out.append(" ".join(vals) if vals else "null")  # viz: print
        elif p[0].endswith(".next"):
            # X.next = Y: change the box X points to. Every name that points to it sees this.
            name = p[0][:-5]
            box = var[name]
            target = 0 if p[2] == "null" else var[p[2]]
            nxt[box] = target  # viz: link
        elif p[0].endswith(".val"):
            name = p[0][:-4]
            box = var[name]
            val[box] = int(p[2])  # viz: setval
        elif p[2] == "new":
            # X = new V: a brand-new box; only X moves.
            name = p[0]
            val.append(int(p[3]))
            nxt.append(0)
            box = len(val) - 1
            var[name] = box  # viz: new
        elif p[2].endswith(".next"):
            # X = Y.next: X moves to the box after Y's box. No box changes.
            name = p[0]
            box = nxt[var[p[2][:-5]]]
            var[name] = box  # viz: follow
        else:
            # X = Y (or X = null): X moves to the same box as Y. No box is copied.
            name = p[0]
            box = 0 if p[2] == "null" else var[p[2]]
            var[name] = box  # viz: alias
    return out


def main():
    lines = sys.stdin.read().split("\n")
    m = int(lines[0])
    out = run_script(lines[1:1 + m])
    sys.stdout.write("\n".join(out) + "\n")


main()
