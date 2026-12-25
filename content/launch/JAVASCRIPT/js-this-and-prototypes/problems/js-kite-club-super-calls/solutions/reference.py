import sys

M = 1000003


def main():
    lines = sys.stdin.read().split("\n")
    types = {"Kite": {"up": None}}
    kites = {}
    out = []

    def fly(t, length, n):
        while t != "Kite" and "fly" not in types[t]:
            t = types[t]["up"]
        if t == "Kite":
            return (length + n) % M
        rule, v = types[t]["fly"]
        up = types[t]["up"]
        if rule == "add":
            return (fly(up, length, n) + v) % M
        if rule == "mul":
            return fly(up, length, n) * v % M
        if rule == "pre":
            return fly(up, length, n + v)
        return (length * v + n) % M

    for i in range(1, int(lines[0]) + 1):
        w = lines[i].split()
        cmd = w[0]
        if cmd == "type":
            types[w[1]] = {"up": w[2]}
            if w[3] != "none":
                types[w[1]]["fly"] = (w[3], int(w[4]))
        elif cmd == "rule":
            types[w[1]]["fly"] = (w[2], int(w[3]))
        elif cmd == "sign":
            types[w[1]]["title"] = w[2]
        elif cmd == "drop":
            types[w[1]].pop(w[2], None)
        elif cmd == "make":
            kites[w[1]] = [w[2], int(w[3]), w[4]]
        elif cmd == "grow":
            kites[w[1]][1] += int(w[2])
        elif cmd == "fly":
            t, length, _ = kites[w[1]]
            out.append(str(fly(t, length, int(w[2]))))
        else:
            t, _, tag = kites[w[1]]
            words = []
            while t != "Kite":
                if "title" in types[t]:
                    words.append(types[t]["title"])
                t = types[t]["up"]
            out.append(".".join([tag] + words[::-1]))
    print("\n".join(out))


main()
