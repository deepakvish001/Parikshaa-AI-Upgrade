class Page:
    def __init__(self, items, version, last):
        self.items, self.version, self.last = items, version, last


class Source:
    def fetch(self, number):
        raise NotImplementedError


class CatalogueWalk:
    def peek(self):
        return "end"  # TODO

    def next(self):
        return "end"

    def resume(self):
        return False


class Catalogue:
    def __init__(self, source):
        pass  # TODO

    def walk(self, limit):
        return CatalogueWalk()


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
