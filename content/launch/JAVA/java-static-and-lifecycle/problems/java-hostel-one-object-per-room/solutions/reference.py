import sys


def main():
    lines = sys.stdin.read().split("\n")
    serial = {}
    knocks = {}
    out = []

    def of(r):
        if not 1 <= r <= 200:
            return None
        if r not in serial:
            serial[r] = len(serial) + 1
        return r

    for line in lines[1:int(lines[0]) + 1]:
        p = line.split()
        if p[0] == "knock":
            r = of(int(p[1]))
            if r is None:
                out.append("no room")
            else:
                knocks[r] = knocks.get(r, 0) + 1
                out.append(f"{serial[r]} {knocks[r]}")
        elif p[0] == "same":
            a = of(int(p[1]))
            b = of(int(p[2]))
            out.append("yes" if a is not None and a == b else "no")
        else:
            out.append(str(len(serial)))
    print("\n".join(out))


main()
