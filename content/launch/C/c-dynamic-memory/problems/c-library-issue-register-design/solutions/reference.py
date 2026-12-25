import sys


def main():
    lines = sys.stdin.read().split("\n")
    q = int(lines[0])
    names = []
    books = []
    strings = 0
    out = []
    for line in lines[1:q + 1]:
        p = line.split()
        k = p[0]
        if k == "1":
            names.append(p[1])
            books.append([])
            strings += 1
            continue
        x = int(p[1])
        if k == "2":
            books[x].append(p[2])
            strings += 1
        elif k == "3":
            i = int(p[2])
            last = books[x].pop()
            if i < len(books[x]):
                books[x][i] = last
            strings -= 1
        elif k == "4":
            y = int(p[2])
            if len(books[x]) > len(books[y]):
                books[x], books[y] = books[y], books[x]
            books[y].extend(books[x])
            books[x] = []
        elif k == "5":
            strings -= 1 + len(books[x])
            books[x] = []
            names[x] = None
        else:
            have = books[x]
            first = have[0] if have else "-"
            last = have[-1] if have else "-"
            out.append(f"{names[x]} {len(have)} {first} {last} {strings}")
    out.append("held 0")
    print("\n".join(out))


main()
