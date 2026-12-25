import sys


def main():
    data = iter(sys.stdin.read().split())
    books, total = 0, 0
    out = []
    for _ in range(int(next(data))):
        k = next(data)
        x = int(next(data)) if k != "3" else 0
        if k == "1":
            out += ["photocopy", "1 %d %d" % (books + 1, total + x)]
        elif k == "2":
            books += 1
            total += x
        elif k == "3":
            out.append("0 %d %d" % (books, total))
        else:
            out += ["photocopy", "photocopy", "2 %d %d" % (books + 1, total + x)]
    out.append("0 %d %d" % (books, total))
    print("\n".join(out))


main()
