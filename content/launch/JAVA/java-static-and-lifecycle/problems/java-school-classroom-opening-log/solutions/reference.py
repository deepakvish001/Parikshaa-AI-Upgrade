import sys


def main():
    lines = sys.stdin.read().split("\n")
    opened = False
    n = 0
    out = []
    for line in lines[1:int(lines[0]) + 1]:
        p = line.split()
        if p[0] == "periods":
            out.append("periods 8")
            continue
        if not opened:
            out.append("gate opens")
            opened = True
        if p[0] in ("open", "teach"):
            n += 1
            out.append(f"room {n}: desks set")
            out.append(f"room {n}: waiting for teacher" if len(p) == 1 else f"room {n}: {p[1]} takes charge")
        else:
            out.append(f"notice: {n} rooms open")
    print("\n".join(out))


main()
