import sys


def main():
    data = sys.stdin.read().split("\n")
    book = {}
    slips = []
    out = []
    for line in data[1:1 + int(data[0])]:
        p = line.split()
        if p[0] == "1":
            key = (p[1], int(p[2]))
            if key in book:
                out.append("taken")
            else:
                book[key] = int(p[3])
                slips.append(key)
                out.append(str(len(slips)))
        elif p[0] == "2":
            i = int(p[1]) - 1
            name, day = slips[i]
            new = int(p[2])
            if new != day and (name, new) in book:
                out.append("taken")
            else:
                book[(name, new)] = book.pop((name, day))
                slips[i] = (name, new)
                out.append("moved")
        elif p[0] == "3":
            out.append(str(book.get((p[1], int(p[2])), -1)))
        else:
            key = slips[int(p[1]) - 1]
            out.append("%d %d" % (key[1], book[key]))
    print("\n".join(out))


main()
