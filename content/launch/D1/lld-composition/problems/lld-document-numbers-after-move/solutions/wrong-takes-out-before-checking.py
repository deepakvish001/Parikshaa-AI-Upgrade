class Paragraph:
    def __init__(self, name):
        self.name, self.parent = name, None

    def home_in(self, section):
        return section.paragraphs if section.parent else None

    def number(self):
        return f"{self.parent.number()}p{self.parent.paragraphs.index(self) + 1}"

    def walk(self):
        return [self]


class Section:
    def __init__(self, name):
        self.name, self.parent = name, None
        self.paragraphs, self.sections = [], []

    def home_in(self, section):
        return section.sections

    def number(self):
        place = str(self.parent.sections.index(self) + 1)
        return f"{self.parent.number()}.{place}" if self.parent.parent else place

    def walk(self):
        inside = [x for part in self.paragraphs + self.sections for x in part.walk()]
        return [self] + inside


class Document:
    def __init__(self):
        self._top = Section("-")
        self._sections = {"-": self._top}
        self._parts = {}

    def _add(self, part, under):
        section = self._sections.get(under)
        home = section and part.home_in(section)
        if part.name in self._parts or home is None:
            return False
        home.append(part)
        part.parent = section
        self._parts[part.name] = part
        return True

    def add_section(self, name, under):
        section = Section(name)
        if not self._add(section, under):
            return False
        self._sections[name] = section
        return True

    def add_paragraph(self, name, under):
        return self._add(Paragraph(name), under)

    def move(self, name, under, place):
        part, section = self._parts.get(name), self._sections.get(under)
        if part is None or section is None:
            return False
        above = section
        while above:
            if above is part:
                return False
            above = above.parent
        home = part.home_in(section)
        if home is None or place > len(home) - (part in home) + 1:
            old = part.home_in(part.parent)
            old.remove(part)
            old.append(part)
            return False
        part.home_in(part.parent).remove(part)
        home.insert(place - 1, part)
        part.parent = section
        return True

    def remove(self, name):
        part = self._parts.get(name)
        if part is None:
            return False
        part.home_in(part.parent).remove(part)
        for x in part.walk():
            del self._parts[x.name]
            self._sections.pop(x.name, None)
        return True

    def number_of(self, name):
        part = self._parts.get(name)
        return part.number() if part else ""

    def outline(self):
        return [f"{x.number()}:{x.name}" for x in self._top.walk()[1:]]


# ---- The program around your classes. ----
def main():
    docs = {"main": Document()}
    doc = docs["main"]
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "open":
            doc = docs.setdefault(a[0], Document())
        elif name == "number":
            print(doc.number_of(a[0]) or "none")
        elif name == "outline":
            print(" ".join(doc.outline()) or "-")
        else:
            if name == "section":
                done = doc.add_section(a[0], a[1])
            elif name == "para":
                done = doc.add_paragraph(a[0], a[1])
            elif name == "move":
                done = doc.move(a[0], a[1], int(a[2]))
            else:
                done = doc.remove(a[0])
            print("yes" if done else "no")


main()
