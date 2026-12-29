class Page:
    def __init__(self, items, version, last):
        self.items, self.version, self.last = items, version, last


class Source:
    def fetch(self, number):
        raise NotImplementedError


class CatalogueWalk:
    def __init__(self, source, limit):
        self._source, self._left = source, limit
        self._given = ""  # the last item given; every name is after ""
        self._count = self._skip = 0
        self._start_reading()

    def _start_reading(self):
        self._skip = self._count
        self._items, self._place, self._number = [], 0, 0
        self._version, self._last, self._changed = None, False, False

    def _read_page(self):
        self._number += 1
        page = self._source.fetch(self._number)
        if self._version is None:
            self._version = page.version
        if page.version != self._version:
            self._changed = True
            return
        self._items = page.items[self._skip:]
        self._skip = max(0, self._skip - len(page.items))
        self._place, self._last = 0, page.last

    def _find(self):
        while self._place == len(self._items) and not self._last and not self._changed:
            self._read_page()
        return self._place < len(self._items)

    def peek(self):
        if self._left == 0:
            return "end"
        if self._find():
            return self._items[self._place]
        return "changed" if self._changed else "end"

    def next(self):
        if self._left == 0 or not self._find():
            return self.peek()
        self._given = self._items[self._place]
        self._place += 1
        self._left -= 1
        self._count += 1
        return self._given

    def resume(self):
        if not self._changed:
            return False
        self._start_reading()
        return True


class Catalogue:
    def __init__(self, source):
        self._source = source

    def walk(self, limit):
        return CatalogueWalk(self._source, limit)


# ---- The program around your classes. ----
class ShopSource(Source):
    def __init__(self, size):
        self.size, self.names, self.version, self.asked = size, [], 1, []

    def put(self, item):
        if item not in self.names:
            self.names.append(item)
            self.names.sort()
            self.version += 1

    def drop(self, item):
        if item in self.names:
            self.names.remove(item)
            self.version += 1

    def fetch(self, number):
        self.asked.append(str(number))
        end = number * self.size
        return Page(self.names[end - self.size:end], self.version, end >= len(self.names))


def main():
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "open":
            source, walks = ShopSource(int(a[0])), {}
            catalogue = Catalogue(source)
        elif name == "put":
            source.put(a[0])
        elif name == "drop":
            source.drop(a[0])
        elif name == "walk":
            walks[a[0]] = catalogue.walk(int(a[1]))
        elif name == "peek":
            print(walks[a[0]].peek())
        elif name == "next":
            print(" ".join([walks[a[0]].next() for _ in range(int(a[1]))]))
        elif name == "resume":
            print("yes" if walks[a[0]].resume() else "no")
        else:
            print(" ".join(source.asked) or "-")
            source.asked.clear()


main()
