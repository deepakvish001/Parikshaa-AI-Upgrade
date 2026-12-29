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
        self._database = database
        self.rollback()

    def rollback(self):
        self._new, self._changed, self._removed = {}, {}, {}

    def register_new(self, page):
        if any(page.id in waiting for waiting in (self._new, self._changed, self._removed)):
            return False
        self._new[page.id] = Page(page.id, page.parent, page.title)
        return True

    def register_changed(self, page):
        if page.id in self._removed:
            return False
        if page.id not in self._new:
            self._changed[page.id] = page
        return True

    def register_removed(self, page):
        if page.id in self._removed:
            return False
        if self._new.pop(page.id, None) is None:
            self._changed.pop(page.id, None)
            self._removed[page.id] = page
        return True

    def commit(self):
        writes = len(self._new) + len(self._changed) + len(self._removed)
        done = set()
        for page in self._new.values():
            self._insert(page, done)
        for page in self._changed.values():
            self._database.update(page)
        for page in self._removed.values():
            self._remove(page, done)
        self.rollback()
        return writes

    def _insert(self, page, done):
        if page.id in done:
            return
        done.add(page.id)
        if page.parent in self._new:
            self._insert(self._new[page.parent], done)
        self._database.insert(page)

    def _remove(self, page, done):
        if page.id in done:
            return
        done.add(page.id)
        for other in self._removed.values():
            if other.parent == page.id:
                self._remove(other, done)
        self._database.remove(page)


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
