import sys


def main():
    lines = sys.stdin.read().split("\n")
    q = int(lines[0])
    a = []
    b = []
    out = []
    for line in lines[1:q + 1]:
        p = line.split()
        k = p[0]
        if k == "1":
            a.append(p[1])
        elif k in ("2", "3"):
            src, dst = (a, b) if k == "2" else (b, a)
            if src:
                dst.append(src.pop())
                out.append("moved")
            else:
                out.append("empty")
        elif k == "4":
            a, b = b, a
        elif k == "5":
            if b:
                b.pop()
            else:
                out.append("empty")
        else:
            x = a[-1] if a else "-"
            y = b[-1] if b else "-"
            out.append(f"{x} {y} {len(a) + len(b)}")
    out.append("held 0")
    print("\n".join(out))


main()
