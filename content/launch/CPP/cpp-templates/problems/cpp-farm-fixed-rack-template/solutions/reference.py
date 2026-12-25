import sys


def main():
    lines = sys.stdin.read().split("\n")
    racks = [None, [0] * 7, [0] * 100, [""] * 4]
    out = []

    def total(r, v):
        if r == 3:
            return "".join(v) or "-"
        return str(sum(v))

    for k in range(1, int(lines[0]) + 1):
        p = lines[k].split()
        r = int(p[0])
        rack = racks[r]
        op = p[1]
        if op == "sum":
            out.append(total(r, rack))
        elif op == "best":
            top = max(rack)
            out.append(f"{rack.index(top)} {len(rack)}")
        else:
            i = int(p[2])
            inside = 0 <= i < len(rack)
            if op == "get":
                out.append((str(rack[i]) or "-") if inside else "no")
                continue
            x = p[3] if r == 3 else int(p[3])
            if op == "put":
                if inside:
                    rack[i] = x
                out.append("ok" if inside else "no")
            else:
                copy = rack[:]
                if inside:
                    copy[i] = x
                out.append(f"{total(r, copy)} {total(r, rack)}")
    print("\n".join(out))


main()
