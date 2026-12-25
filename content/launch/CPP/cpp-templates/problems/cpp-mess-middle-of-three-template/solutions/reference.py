import sys


def main():
    t = sys.stdin.read().split()
    p = 1
    out = []
    for _ in range(int(t[0])):
        kind = t[p]
        p += 1
        if kind == "t":
            v = sorted((int(t[p + 2 * k]), int(t[p + 2 * k + 1])) for k in range(3))
            p += 6
            out.append(f"{v[1][0]}:{v[1][1]}")
        else:
            v = t[p:p + 3]
            p += 3
            if kind == "i":
                v = [int(x) for x in v]
            out.append(str(sorted(v)[1]))
    print("\n".join(out))


main()
