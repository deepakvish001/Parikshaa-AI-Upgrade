import sys


def main():
    lines = sys.stdin.read().split("\n")
    shelf = {}
    out = []
    for i in range(1, int(lines[0]) + 1):
        w = lines[i].split()
        kind, tag = w[0], w[1]
        total = sum(int(x) for x in w[3:])
        typ, where, first, label = "object", "maker", i, "-"
        if kind == "toy":
            label = "#" + tag
        elif kind == "shelf":
            label = "#" + tag
            if tag in shelf:
                shelf[tag][0] += total
                total, first = shelf[tag]
            else:
                shelf[tag] = [total, i]
        elif kind == "fn":
            typ, where = "function", "function"
        elif kind == "box":
            where = "plain"
            total *= 2
        elif kind == "bare":
            where = "plain"
        out.append(f"{typ} {where} {tag} {total} hand {first} {label}")
    print("\n".join(out))


main()
