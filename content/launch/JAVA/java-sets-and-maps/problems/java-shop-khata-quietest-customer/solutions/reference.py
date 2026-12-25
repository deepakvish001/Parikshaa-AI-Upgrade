import sys
from collections import OrderedDict


def main():
    book = OrderedDict()
    for row in sys.stdin.read().splitlines()[1:]:
        w = row.split()
        if w[0] == "add":
            book[w[1]] = book.get(w[1], 0) + int(w[2])
            book.move_to_end(w[1])
        elif w[0] == "ask":
            if w[1] in book:
                book.move_to_end(w[1])
                print(book[w[1]])
            else:
                print(-1)
        elif w[0] == "has":
            print("yes" if w[1] in book else "no")
        elif w[0] == "close":
            if book:
                name, money = book.popitem(last=False)
                print(f"{name}:{money}")
            else:
                print("-")
        else:
            got = []
            for name in book:
                if len(got) == int(w[1]):
                    break
                got.append(f"{name}:{book[name]}")
            print(" ".join(got) or "empty")


main()
