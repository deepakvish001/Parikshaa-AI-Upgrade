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
        self.title = title  # TODO

    def add(self, node):
        pass

    def accept(self, visitor):
        pass


class Paragraph(Node):
    def __init__(self, words):
        self.words = words

    def accept(self, visitor):
        pass


class Picture(Node):
    def __init__(self, name):
        self.name = name

    def accept(self, visitor):
        pass


class Outline(DocVisitor):
    def __init__(self, depth):
        pass

    def lines(self):
        return []


class WordCount(DocVisitor):
    def counts(self):
        return []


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
