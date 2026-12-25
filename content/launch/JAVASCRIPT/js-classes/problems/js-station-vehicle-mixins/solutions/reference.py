import sys


def main():
    import sys
    lines = sys.stdin.read().split("\n")
    q = int(lines[0])
    cars = []
    word = {"F": "fuel", "T": "sold", "D": "late"}
    need = {"fuel": "F", "sell": "T", "late": "D"}
    for row in lines[1:q + 1]:
        w = row.split()
        op = w[0]
        if op == "new":
            order = "" if w[2] == "-" else w[2]
            cars.append((w[1], order, {c: 0 for c in order}))
            continue
        name, order, val = cars[int(w[1]) - 1]
        if op == "has":
            got = [m for m in ("fuel", "sell", "late") if need[m] in order]
            print(" ".join(got) if got else "plain")
        elif op == "show":
            print(name + "".join(" %s=%d" % (word[c], val[c]) for c in order))
        elif op == "reset":
            for c in order:
                val[c] = 0
        elif need[op] not in order:
            print("none")
        else:
            c = need[op]
            x = int(w[2])
            if op == "fuel":
                val[c] = min(100, val[c] + x)
                print(val[c])
            elif op == "late":
                val[c] += x
                print(val[c])
            elif val[c] + x <= 40:
                val[c] += x
                print("yes")
            else:
                print("no")


main()
