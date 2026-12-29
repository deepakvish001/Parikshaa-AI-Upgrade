class TitleSource:
    def titles(self, word, limit):
        raise NotImplementedError


class WordIndex:
    def lookup(self, word):
        raise NotImplementedError

    def title_of(self, id):
        raise NotImplementedError


class PageServer:
    def query(self, word, page):
        raise NotImplementedError


class IndexTitles(TitleSource):
    def __init__(self, index):
        self._index = index

    def titles(self, word, limit):
        return [self._index.title_of(i) for i in self._index.lookup(word)[:limit]]


class ServerTitles(TitleSource):
    def __init__(self, server):
        self._server = server

    def titles(self, word, limit):
        found, page = [], 0
        while len(found) < limit:
            group = self._server.query(word, page)
            found += group
            page += 1
            if len(group) < 3:
                break
        return found[:limit]


class SearchBox:
    def __init__(self, source, limit):
        self._source = source
        self._limit = limit
        self._word = None
        self._answer = []

    def type(self, word):
        if len(word) < 2 or not isinstance(self._source, (IndexTitles, ServerTitles)):
            return []
        if word != self._word:
            self._answer = self._source.titles(word, self._limit)
            self._word = word
        return list(self._answer)

    def switch_to(self, source):
        self._source = source
        self._word = None


# ---- The program around your classes. ----
class Library(WordIndex, PageServer):
    def __init__(self):
        self.pages, self.calls = [], 0

    def lookup(self, word):
        self.calls += 1
        return [i for i, (_, words) in enumerate(self.pages) if word in words]

    def title_of(self, id):
        self.calls += 1
        return self.pages[id][0]

    def query(self, word, page):
        ids = self.lookup(word)[::-1]
        return [self.pages[i][0] for i in ids[page * 3:page * 3 + 3]]


class HouseTitles(TitleSource):
    def __init__(self, library):
        self.library = library

    def titles(self, word, limit):
        return sorted(self.library.pages[i][0] for i in self.library.lookup(word))[:limit]


def main():
    library = Library()
    kinds = {"index": IndexTitles, "server": ServerTitles, "house": HouseTitles}
    box = None
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "page":
            library.pages.append((a[0], a[2:]))
        elif name == "box":
            box = SearchBox(kinds[a[0]](library), int(a[1]))
        elif name == "switch":
            box.switch_to(kinds[a[0]](library))
        elif name == "type":
            got = box.type(a[0])
            print(" ".join(got) or "-")
            got.clear()
        else:
            print(library.calls)
            library.calls = 0


main()
