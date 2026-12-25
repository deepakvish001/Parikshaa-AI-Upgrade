import sys
from bisect import bisect_left, insort


def main():
    lines = sys.stdin.read().split("\n")
    copies = {}
    titles = {}
    out = []
    for i in range(1, int(lines[0]) + 1):
        w = lines[i].split()
        if w[0] == "1":
            key = (w[1], w[2])
            if key not in copies:
                copies[key] = 0
                insort(titles.setdefault(w[1], []), w[2])
            copies[key] += int(w[3])
        elif w[0] == "2":
            key = (w[1], w[2])
            if key not in copies:
                out.append("no")
                continue
            out.append("yes")
            copies[key] -= 1
            if copies[key] == 0:
                del copies[key]
                shelf = titles[w[1]]
                shelf.pop(bisect_left(shelf, w[2]))
                if not shelf:
                    del titles[w[1]]
        elif w[0] == "3":
            shelf = titles.get(w[1])
            out.append(f"{len(shelf)} {shelf[0]}" if shelf else "0 -")
        else:
            out.append(str(len(titles)))
    print("\n".join(out))


main()
