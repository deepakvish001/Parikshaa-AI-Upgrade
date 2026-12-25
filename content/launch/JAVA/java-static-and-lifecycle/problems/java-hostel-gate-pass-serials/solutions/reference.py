import sys


def main():
    lines = sys.stdin.read().split("\n")
    passes = {}
    back = set()
    out = []
    for line in lines[1:int(lines[0]) + 1]:
        p = line.split()
        if p[0] == "issue":
            d = int(p[2])
            if 1 <= d <= 30:
                s = 101 + len(passes)
                passes[s] = f"{s} {p[1]} {d}"
                out.append(str(s))
            else:
                out.append("refused")
        elif p[0] == "out":
            out.append(str(len(passes) - len(back)))
        else:
            s = int(p[1])
            if s not in passes:
                out.append("unknown")
            elif p[0] == "show":
                out.append(passes[s])
            elif s in back:
                out.append("already")
            else:
                back.add(s)
                out.append("ok")
    print("\n".join(out))


main()
