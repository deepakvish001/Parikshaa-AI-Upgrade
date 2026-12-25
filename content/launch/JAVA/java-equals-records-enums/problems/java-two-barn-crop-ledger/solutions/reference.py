import sys


def main():
    names = ["WHEAT", "RICE", "BAJRA", "MAIZE", "GRAM", "MUSTARD"]
    barns = {"1": {}, "2": {}}
    lines = sys.stdin.read().split("\n")
    out = []
    for line in lines[1:int(lines[0]) + 1]:
        p = line.split()
        op = p[0]
        if op == "add":
            barns[p[1]][p[2]] = barns[p[1]].get(p[2], 0) + int(p[3])
        elif op == "take":
            have = barns[p[1]].get(p[2])
            if have is not None and have >= int(p[3]):
                barns[p[1]][p[2]] = have - int(p[3])
                out.append("OK")
            else:
                out.append("NO")
        elif op == "clear":
            barns[p[1]].pop(p[2], None)
        elif op == "pour":
            src, dst = barns[p[1]], barns[p[2]]
            for k in src:
                dst[k] = dst.get(k, 0) + src[k]
            src.clear()
        else:
            d = barns[p[1]]
            out.append(" ".join(f"{n}={d[n]}" for n in names if n in d) or "EMPTY")
    print("\n".join(out))


main()
