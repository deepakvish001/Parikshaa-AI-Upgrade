class PageServer:
    """Holds the items and writes down which pages it was asked for."""

    def __init__(self, page_size, items):
        self.page_size, self.items, self.asked = page_size, items, []

    def fetch(self, number):
        self.asked.append(number)
        return self.items[(number - 1) * self.page_size:number * self.page_size]


class PageReader:
    def __init__(self, server):
        self._server = server

    def page_size(self):
        return self._server.page_size

    def page_count(self):
        return (len(self._server.items) + self.page_size() - 1) // self.page_size()

    def load_page(self, number):
        return self._server.fetch(number)


class Rows:
    def size(self):
        raise NotImplementedError

    def get(self, index):
        raise NotImplementedError

    def take(self, start, count):
        raise NotImplementedError


class PagedRows(PageReader, Rows):
    def __init__(self, server):
        super().__init__(server)
        self._kept = {}

    def _page(self, number):
        if number not in self._kept:
            self._kept[number] = self.load_page(number)
        return self._kept[number]

    def size(self):
        pages = self.page_count()
        if pages == 0:
            return 0
        return (pages - 1) * self.page_size() + len(self._page(pages))

    def get(self, index):
        found = self.take(index, 1)
        return found[0] if found else "none"

    def take(self, start, count):
        size = self.page_size()
        items = []
        if start % size == 0 and count == size and start // size < self.page_count():
            return self._page(start // size + 1)
        for place in range(start, min(start + count, self.page_count() * size)):
            page = self._page(place // size + 1)
            if place % size < len(page):
                items.append(page[place % size])
        return items


# ---- The program around your classes. ----
def main():
    servers, rows = {}, {}
    for _ in range(int(input())):
        name, who, *a = input().split()
        if name == "open":
            servers[who] = PageServer(int(a[0]), a[2:])
            rows[who] = PagedRows(servers[who])
        elif name == "size":
            print(rows[who].size())
        elif name == "get":
            print(rows[who].get(int(a[0])))
        elif name == "take":
            got = rows[who].take(int(a[0]), int(a[1]))
            print(" ".join(got) or "-")
            got.clear()
        elif name == "page":
            print(" ".join(rows[who].load_page(int(a[0]))))
        else:
            print(" ".join(map(str, servers[who].asked)) or "-")
            servers[who].asked = []


main()
