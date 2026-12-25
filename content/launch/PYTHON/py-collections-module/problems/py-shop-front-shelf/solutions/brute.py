import sys


def main():
    lines = sys.stdin.read().split("\n")
    k, q = map(int, lines[0].split())
    shelf = []
    for line in lines[1:q + 1]:
        part = line.split()
        if part[0] == "S":
            if part[1] in shelf:
                shelf.remove(part[1])
            shelf.append(part[1])
            if len(shelf) > k:
                del shelf[0]
        elif part[0] == "C":
            if part[1] in shelf:
                shelf.remove(part[1])
                shelf.insert(0, part[1])
        else:
            print(" ".join(shelf) if shelf else "-")


main()
