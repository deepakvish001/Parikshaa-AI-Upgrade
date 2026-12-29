class Book:
    SHELF = "-"
    readers = {}

    @property
    def _holder(self):
        return Book.readers.get(self._title, Book.SHELF)

    @_holder.setter
    def _holder(self, reader):
        Book.readers[self._title] = reader

    def __init__(self, title):
        self._title = title
        self._times = 0

    def title(self):
        return self._title

    def lend(self, reader):
        if self._holder != Book.SHELF:
            return False
        self._holder = reader
        self._times += 1
        return True

    def give_back(self):
        reader, self._holder = self._holder, Book.SHELF
        return reader

    def holder(self):
        return self._holder

    def times_lent(self):
        return self._times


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
