import sys


def main():
    data = sys.stdin.read().split()
    pos = 1
    loaded = set()
    made = 0
    lit = 0
    out = []

    def load_tent():
        if "T" not in loaded:
            loaded.add("T")
            out.append("load Tent")

    def load_light():
        load_tent()
        if "L" not in loaded:
            loaded.add("L")
            out.append("load LightTent")

    for _ in range(int(data[0])):
        cmd = data[pos]
        pos += 1
        if cmd == "tent":
            load_tent()
            made += 1
            out += ["block Tent", "show %d" % made, "end Tent %d" % made]
        elif cmd == "light":
            b = int(data[pos])
            pos += 1
            load_light()
            made += 1
            out += ["block Tent", "show %d 0 4 0" % made, "end Tent %d" % made, "tie", "block LightTent 4 6"]
            lit += 1
            out.append("end LightTent %d %d 4 6" % (made, b))
        elif cmd == "rows":
            out.append("rows 12")
        elif cmd == "lit":
            load_light()
            out.append("lit %d" % lit)
        else:
            load_tent()
            out.append("%s %d" % (cmd, made))
    print("\n".join(out))


main()
