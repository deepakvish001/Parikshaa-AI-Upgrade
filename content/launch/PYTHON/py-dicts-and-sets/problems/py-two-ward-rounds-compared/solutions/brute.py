import sys


def main():
    lines = sys.stdin.read().split("\n")
    a = lines[0].split()[1:]
    b = lines[1].split()[1:]
    every = []
    for x in a + b:
        if x not in every:
            every.append(x)
    every.sort()
    rows = [("any", every),
            ("both", [x for x in every if x in a and x in b]),
            ("morning", [x for x in every if x in a and x not in b]),
            ("once", [x for x in every if (x in a) != (x in b)])]
    for label, ids in rows:
        print(label + ": " + (" ".join(ids) or "-"))


main()
