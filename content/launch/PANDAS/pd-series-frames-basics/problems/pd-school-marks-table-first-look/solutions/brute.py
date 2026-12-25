import sys


def kind(values):
    try:
        for v in values:
            int(v)
        return "int"
    except ValueError:
        pass
    try:
        for v in values:
            float(v)
        return "float"
    except ValueError:
        return "text"


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        n, k = map(int, lines[at].split())
        head = lines[at + 1].split(",")
        rows = [line.split(",") for line in lines[at + 2:at + 2 + n]]
        at += 2 + n
        kinds = [kind([r[c] for r in rows]) for c in range(len(head))]
        print(n, len(head))
        print(" ".join(kinds))
        for r in rows[:k]:
            print(" ".join("%.2f" % float(v) if kinds[c] == "float" else v for c, v in enumerate(r)))


main()
