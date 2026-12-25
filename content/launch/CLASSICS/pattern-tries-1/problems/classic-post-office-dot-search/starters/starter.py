import sys


class NameBook:
    def __init__(self):
        pass

    def add(self, word):
        # TODO: your code here
        pass

    def has(self, pattern):
        # TODO: your code here
        return False


def main():
    data = sys.stdin.read().split()
    book = NameBook()
    for i in range(int(data[0])):
        op, text = data[1 + 2 * i], data[2 + 2 * i]
        if op == "add":
            book.add(text)
        else:
            print("yes" if book.has(text) else "no")


main()
