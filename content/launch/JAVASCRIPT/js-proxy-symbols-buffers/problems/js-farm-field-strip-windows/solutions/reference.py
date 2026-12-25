import sys


def clamp(v):
    if v <= 0:
        return 0
    if v >= 255:
        return 255
    return round(v)


def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    field = [0] * n
    strips = [(field, range(n))]
    out = []
    for c in range(1, q + 1):
        p = lines[c].split()
        op = p[0]
        if op == "LAND":
            out.append(" ".join(map(str, field)))
            continue
        land, at = strips[int(p[1]) - 1]
        size = len(at)
        if op == "SUB":
            start, stop, _ = slice(int(p[2]), int(p[3])).indices(size)
            part = at[start:max(start, stop)]
            strips.append((land, part))
            out.append(str(len(part)))
        elif op == "COPY":
            strips.append(([land[i] for i in at], range(size)))
            out.append(str(size))
        elif op in ("SET", "GET", "HAS"):
            k = int(p[2])
            inside = -size <= k < size
            if op == "HAS":
                out.append("YES" if inside else "NO")
            elif not inside:
                out.append("OUT" if op == "SET" else "NONE")
            else:
                if op == "SET":
                    land[at[k]] = clamp(float(p[3]))
                out.append(str(land[at[k]]))
        elif op == "WATER":
            x = float(p[2])
            for i in at:
                land[i] = clamp(land[i] + x)
            out.append("OK")
        elif op == "SHOW":
            out.append(" ".join(str(land[i]) for i in at) if size else "EMPTY")
        else:
            out.append("[object Strip]")
    print("\n".join(out))


main()
