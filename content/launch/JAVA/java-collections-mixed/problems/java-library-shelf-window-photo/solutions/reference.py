import sys


def main():
    lines = sys.stdin.read().split("\n")
    shelf, photos = [], []
    for line in lines[1:int(lines[0]) + 1]:
        p = line.split()
        if p[0] == "add":
            shelf.append(p[1])
        elif p[0] == "remove":
            if p[1] in shelf:
                shelf.remove(p[1])
                print("yes")
            else:
                print("no")
        elif p[0] == "photo":
            photos.append(tuple(shelf))
        elif p[0] == "poke":
            print("refused refused" if photos else "refused")
        else:
            if p[0] == "now":
                books, i = shelf, int(p[1])
            else:
                k, i = int(p[1]), int(p[2])
                books = photos[k - 1] if k <= len(photos) else ()
            print(len(books), books[i - 1] if i <= len(books) else "-")


main()
