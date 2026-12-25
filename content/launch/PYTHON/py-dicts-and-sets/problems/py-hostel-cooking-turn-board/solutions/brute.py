import sys


def main():
    lines = sys.stdin.read().split("\n")
    q = int(lines[0])
    names = []
    points = []
    for i in range(1, q + 1):
        p = lines[i].split()
        if p[0] == "show":
            if not names:
                print("empty")
            else:
                print(" ".join(names[j] + "=" + points[j] for j in range(len(names))))
            continue
        where = names.index(p[1]) if p[1] in names else -1
        if p[0] == "set":
            if where < 0:
                names.append(p[1])
                points.append(p[2])
            else:
                points[where] = p[2]
        elif where >= 0:
            name = names.pop(where)
            value = points.pop(where)
            if p[0] == "last":
                names.append(name)
                points.append(value)


main()
