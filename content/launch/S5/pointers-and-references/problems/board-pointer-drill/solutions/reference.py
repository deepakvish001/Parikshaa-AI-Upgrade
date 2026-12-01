import sys


def run_script(lines):
    # ref maps a variable name to the id of the box it points to; a name that is missing, or -1, is null.
    # vals[id] is the number inside box id. Boxes are only ever added, never copied.
    ref = {}
    vals = []
    out = []
    for line in lines:
        p = line.split()
        if p[0] == "print":
            box = ref.get(p[1], -1)
            out.append("null" if box == -1 else str(vals[box]))  # viz: show
        elif p[0] == "same":
            # Same box? Compare the arrows (box ids), never the numbers inside.
            out.append("YES" if ref.get(p[1], -1) == ref.get(p[2], -1) else "NO")  # viz: same
        elif p[0].endswith(".val"):
            # Change the box: every name that points to it sees the new number.
            vals[ref[p[0][:-4]]] = int(p[2])  # viz: write
        elif p[2] == "new":
            # A brand-new box; only this one name moves to it.
            vals.append(int(p[3]))
            ref[p[0]] = len(vals) - 1  # viz: new
        elif p[2] == "null":
            ref[p[0]] = -1  # viz: point
        else:
            # Copy the arrow, not the box: both names now lead to one box.
            ref[p[0]] = ref.get(p[2], -1)  # viz: point
    return out


def main():
    lines = sys.stdin.read().split("\n")
    m = int(lines[0])
    out = run_script(lines[1:1 + m])
    sys.stdout.write("\n".join(out) + "\n")


main()
