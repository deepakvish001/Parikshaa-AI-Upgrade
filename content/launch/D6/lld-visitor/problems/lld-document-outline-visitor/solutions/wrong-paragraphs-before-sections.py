class Node:
    def accept(self, visitor):
        raise NotImplementedError


class DocVisitor:
    def enter_section(self, section):
        return True

    def leave_section(self, section):
        pass

    def visit_paragraph(self, paragraph):
        pass

    def visit_picture(self, picture):
        pass


class Section(Node):
    def __init__(self, title):
        self.title = title
        self._parts = []

    def add(self, node):
        self._parts.append(node)

    def accept(self, visitor):
        if visitor.enter_section(self):
            for part in sorted(self._parts, key=lambda p: isinstance(p, Section)):
                part.accept(visitor)
        visitor.leave_section(self)


class Paragraph(Node):
    def __init__(self, words):
        self.words = words

    def accept(self, visitor):
        visitor.visit_paragraph(self)


class Picture(Node):
    def __init__(self, name):
        self.name = name

    def accept(self, visitor):
        visitor.visit_picture(self)


class Outline(DocVisitor):
    def __init__(self, depth):
        self._depth = depth
        self._numbers = [0]  # the last number used on each open level
        self._lines = []

    def enter_section(self, section):
        self._numbers[-1] += 1
        self._lines.append(".".join(map(str, self._numbers)) + ":" + section.title)
        self._numbers.append(0)
        return len(self._numbers) <= self._depth

    def leave_section(self, section):
        self._numbers.pop()

    def lines(self):
        return list(self._lines)


class WordCount(DocVisitor):
    def __init__(self):
        self._titles = []
        self._words = []
        self._open = []  # places of the sections we are inside of

    def enter_section(self, section):
        self._open.append(len(self._titles))
        self._titles.append(section.title)
        self._words.append(0)
        return True

    def leave_section(self, section):
        done = self._open.pop()
        if self._open:
            self._words[self._open[-1]] += self._words[done]

    def visit_paragraph(self, paragraph):
        self._words[self._open[-1]] += paragraph.words

    def counts(self):
        return [f"{t}={w}" for t, w in zip(self._titles, self._words)]


# ---- The program around your classes. ----
class Trace(DocVisitor):
    def __init__(self, skip):
        self.skip = skip
        self.calls = []

    def enter_section(self, section):
        self.calls.append("<" + section.title)
        return section.title != self.skip

    def leave_section(self, section):
        self.calls.append(">" + section.title)

    def visit_paragraph(self, paragraph):
        self.calls.append(f"p{paragraph.words}")

    def visit_picture(self, picture):
        self.calls.append("@" + picture.name)


def main():
    docs = []
    path = []
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "doc":
            path = [Section(a[0])]
            docs.append(path[0])
        elif name == "open":
            section = Section(a[0])
            path[-1].add(section)
            path.append(section)
        elif name == "close":
            if len(path) > 1:
                path.pop()
        elif name == "para":
            path[-1].add(Paragraph(int(a[0])))
        elif name == "picture":
            path[-1].add(Picture(a[0]))
        elif name == "trace":
            v = Trace(a[0])
            docs[-1].accept(v)
            print(*v.calls)
        else:
            outline = name in ("outline", "shelf")
            v = Outline(int(a[0])) if outline else WordCount()
            for doc in docs if name.startswith("shelf") else docs[-1:]:
                doc.accept(v)
            print(*(v.lines() if outline else v.counts()))


main()
