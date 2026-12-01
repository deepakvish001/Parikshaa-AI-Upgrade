import sys


def run_script(cmds):
    val = [0]
    nxt = [0]
    var = {}
    out = []
    for line in cmds:
        p = line.split()
        if p[0] == "print":
            box = var[p[1]]
            vals = []
            while box != 0:
                vals.append(str(val[box]))
                box = nxt[box]
            out.append(" ".join(vals) if vals else "null")
        elif p[0].endswith(".next"):
            nxt[var[p[0][:-5]]] = 0 if p[2] == "null" else var[p[2]]
        elif p[0].endswith(".val"):
            val[var[p[0][:-4]]] = int(p[2])
        elif p[2] == "new":
            val.append(int(p[3]))
            nxt.append(0)
            var[p[0]] = len(val) - 1
        elif p[2].endswith(".next"):
            var[p[0]] = nxt[var[p[2][:-5]]]
        elif p[2] == "null":
            var[p[0]] = 0
        else:
            # BUG: "X = Y" makes a copy of Y's box (same val, same next), so X and Y are not aliases.
            src = var[p[2]]
            if src == 0:
                var[p[0]] = 0
            else:
                val.append(val[src])
                nxt.append(nxt[src])
                var[p[0]] = len(val) - 1
    return out


def main():
    lines = sys.stdin.read().split("\n")
    m = int(lines[0])
    sys.stdout.write("\n".join(run_script(lines[1:1 + m])) + "\n")


main()
