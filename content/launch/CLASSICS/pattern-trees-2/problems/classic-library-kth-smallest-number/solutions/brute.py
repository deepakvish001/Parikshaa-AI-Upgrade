import sys


def main():
    data = sys.stdin.read().split()
    books = []
    for sign, text in zip(data[1::2], data[2::2]):
        x = int(text)
        if sign == "+":
            if x not in books:
                books.append(x)
        elif sign == "-":
            if x in books:
                books.remove(x)
        else:
            ordered = sorted(books)
            print(ordered[x - 1] if x <= len(ordered) else -1)


main()
