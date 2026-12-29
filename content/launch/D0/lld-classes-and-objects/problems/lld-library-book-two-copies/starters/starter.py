class Book:
    def __init__(self, title):
        pass  # TODO

    def title(self):
        return ""

    def lend(self, reader):
        return False

    def give_back(self):
        return ""

    def holder(self):
        return ""

    def times_lent(self):
        return 0


# ---- The program around your classes. ----
def main():
    copies = {}
    for _ in range(int(input())):
        name, sticker, *a = input().split()
        if name == "add":
            copies[sticker] = Book(a[0])
            continue
        book = copies[sticker]
        if name == "lend":
            print("lent" if book.lend(a[0]) else "refused")
        elif name == "back":
            print(book.give_back())
        elif name == "holder":
            print(book.holder())
        elif name == "times":
            print(book.times_lent())
        else:
            print(book.title())


main()
