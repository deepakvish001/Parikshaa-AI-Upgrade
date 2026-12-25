import sys


def main():
    lines = sys.stdin.read().split("\n")
    out = []
    for row in lines[1:1 + int(lines[0])]:
        ids = row.split()[1:]
        for d in ids:
            out += ["in " + d + ".chair", "in " + d + ".lamp", "in " + d + ".stand", "open " + d]
        for d in ids[::-1]:
            out += ["close " + d, "out " + d + ".stand", "out " + d + ".lamp", "out " + d + ".chair"]
        out.append("---")
    print("\n".join(out))


main()
