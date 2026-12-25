import sys
from collections import OrderedDict


def main():
    lines = sys.stdin.read().split("\n")
    limit, q = map(int, lines[0].split())
    books = OrderedDict()
    used = 0
    out = []
    for line in lines[1:q + 1]:
        w = line.split()
        code = int(w[1])
        if w[0] == "put":
            width = int(w[2])
            fallen = []
            if width <= limit:
                star = False
                if code in books:
                    old_width, star = books.pop(code)
                    used -= old_width
                while used + width > limit:
                    front = next(iter(books))
                    w2, s2 = books[front]
                    if s2:
                        books[front] = (w2, False)
                        books.move_to_end(front)
                    else:
                        del books[front]
                        used -= w2
                        fallen.append(front)
                books[code] = (width, star)
                used += width
            out.append(" ".join(map(str, fallen)) if fallen else "none")
        elif w[0] == "read":
            if code in books:
                books.move_to_end(code)
                out.append(str(books[code][0]))
            else:
                out.append("-1")
        else:
            if code in books:
                books[code] = (books[code][0], True)
                out.append("yes")
            else:
                out.append("no")
    out.append(" ".join(map(str, books)) if books else "none")
    print("\n".join(out))


main()
