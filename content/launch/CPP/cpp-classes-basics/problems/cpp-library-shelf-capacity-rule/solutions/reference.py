import sys


def main():
    data = sys.stdin.read().split()
    width = int(data[0])
    q = int(data[1])
    pos = 2
    books = []
    used = 0
    for _ in range(q):
        kind = data[pos]
        pos += 1
        good = False
        if kind == "1":
            t = int(data[pos])
            pos += 1
            if t > 0 and used + t <= width:
                books.append(t)
                used += t
                good = True
        elif kind == "2":
            if books:
                used -= books.pop()
                good = True
        else:
            new = int(data[pos])
            pos += 1
            if new >= 0 and new >= used:
                width = new
                good = True
        print("OK" if good else "NO", len(books), width - used)


main()
