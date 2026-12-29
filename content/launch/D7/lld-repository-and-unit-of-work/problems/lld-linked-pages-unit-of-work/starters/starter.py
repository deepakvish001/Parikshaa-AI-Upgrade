class Page:
    def __init__(self, id, parent, title):
        self.id, self.parent, self.title = id, parent, title


class Database:
    def insert(self, page):
        raise NotImplementedError

    def update(self, page):
        raise NotImplementedError

    def remove(self, page):
        raise NotImplementedError


class UnitOfWork:
    def __init__(self, database):
        pass  # TODO

    def register_new(self, page):
        return False

    def register_changed(self, page):
        return False

    def register_removed(self, page):
        return False

    def rollback(self):
        pass

    def commit(self):
        return 0


# ---- The program around your classes. ----
class WriteBook(Database):
    def __init__(self):
        self.total = 0
        self.fresh = []

    def _note(self, text):
        self.total += 1
        self.fresh.append(text)

    def insert(self, page):
        self._note(f"+{page.id}:{page.title}")

    def update(self, page):
        self._note(f"~{page.id}:{page.title}")

    def remove(self, page):
        self._note(f"-{page.id}")


def main():
    book = WriteBook()
    units = [UnitOfWork(book), UnitOfWork(book)]
    unit = units[0]
    pages = {}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "page":
            pages[a[0]] = Page(a[0], a[1], a[2])
        elif name == "title":
            pages[a[0]].title = a[1]
        elif name == "use":
            unit = units[int(a[0]) - 1]
        elif name == "new":
            print("yes" if unit.register_new(pages[a[0]]) else "no")
        elif name == "change":
            print("yes" if unit.register_changed(pages[a[0]]) else "no")
        elif name == "remove":
            print("yes" if unit.register_removed(pages[a[0]]) else "no")
        elif name == "rollback":
            unit.rollback()
        elif name == "written":
            print(book.total)
        else:
            count = unit.commit()
            print(count, *book.fresh)
            book.fresh = []


main()
