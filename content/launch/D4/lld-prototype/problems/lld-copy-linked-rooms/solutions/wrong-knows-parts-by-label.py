class Part:
    def label(self):
        raise NotImplementedError

    def rename(self, name):
        raise NotImplementedError

    def links(self):
        raise NotImplementedError

    def link(self, part):
        raise NotImplementedError

    def blank(self):
        raise NotImplementedError


class Room(Part):
    def __init__(self, name):
        self._name = name
        self._links = []

    def label(self):
        return self._name

    def rename(self, name):
        self._name = name

    def links(self):
        return list(self._links)

    def link(self, part):
        self._links.append(part)

    def blank(self):
        return Room(self._name)


class Copier:
    def __init__(self):
        self._twins = {}  # old part -> its one copy, by the object itself

    def copy(self, part):
        todo = []  # old parts whose links are not copied yet
        twin = self._twin_of(part, todo)
        while todo:
            old = todo.pop()
            for other in old.links():
                self._twins[old].link(self._twin_of(other, todo))
        return twin

    def _twin_of(self, part, todo):
        for old, twin in self._twins.items():
            if old.label() == part.label():
                return twin
        self._twins[part] = part.blank()
        todo.append(part)
        return self._twins[part]


# ---- The program around your classes. ----
class Lift(Part):
    def __init__(self, name, seats):
        self.name, self.seats, self.stop = name, seats, None

    def label(self):
        return f"{self.name}/{self.seats}"

    def rename(self, name):
        self.name = name

    def links(self):
        return [] if self.stop is None else [self.stop]

    def link(self, part):
        self.stop = part

    def blank(self):
        return Lift(self.name, self.seats)


def walk(start):
    order, place, words = [start], {start: 1}, []
    for part in order:
        to = part.links()
        for other in to:
            if other not in place:
                order.append(other)
                place[other] = len(order)
        words.append(part.label() + ":" + (",".join(str(place[x]) for x in to) or "-"))
        to.clear()
    return " ".join(words)


def main():
    copiers = {"1": Copier(), "2": Copier()}
    parts = []

    def at(number):
        i = int(number)
        return parts[i - 1] if i <= len(parts) else None

    for _ in range(int(input())):
        name, *a = input().split()
        if name == "room":
            parts.append(Room(a[0]))
        elif name == "lift":
            parts.append(Lift(a[0], int(a[1])))
        elif name == "copier":
            copiers[a[0]] = Copier()
        else:
            one = at(a[1] if name == "copy" else a[0])
            two = at(a[1]) if name in ("link", "same") else one
            if one is None or two is None:
                print("none")
            elif name == "link":
                one.link(two)
            elif name == "same":
                print("yes" if one is two else "no")
            elif name == "rename":
                one.rename(a[1])
            elif name == "walk":
                print(walk(one))
            else:
                if name == "copy":
                    found = copiers[a[0]].copy(one)
                else:
                    links = one.links()
                    found = links[int(a[1]) - 1] if int(a[1]) <= len(links) else None
                if found is None:
                    print("none")
                else:
                    parts.append(found)


main()
