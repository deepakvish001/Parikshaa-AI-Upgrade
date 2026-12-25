import sys

rows = sys.stdin.read().split("\n")
farms = {"1": [], "2": []}
lines = {}
for row in rows[1:int(rows[0]) + 1]:
    w = row.split()
    if w[0] == "reg":
        farms[w[1]].insert(0, (w[2], w[3:]))
        print("ok")
    elif w[0] == "build":
        chosen = []
        good = True
        for name in w[4:]:
            found = [spec for key, spec in farms[w[1]] if key == name]
            if found:
                chosen.append(found[0])
            else:
                good = False
        lines[w[2]] = [chosen, w[3], 0] if good else None
        print("built" if good else "unknown")
    else:
        line = lines.get(w[1])
        if line is None:
            print("no line")
            continue
        value = int(w[2])
        for spec in line[0]:
            op = spec[0]
            plain = [int(a) for a in spec[1:] if "=" not in a]
            named = dict(a.split("=") for a in spec[1:] if "=" in a)
            if op == "add":
                for a in plain:
                    value += a
            elif op == "times":
                value *= plain[0]
            elif op == "less":
                cut = value - (value * int(named.get("percent", 10))) // 100
                floor = int(named.get("keep", 0))
                value = cut if cut > floor else floor
            else:
                size = int(named.get("size", 10))
                value = (value // size) * size
            if line[1] != "-" and value > int(line[1]):
                value = int(line[1])
        line[2] += 1
        print(value, line[2])
