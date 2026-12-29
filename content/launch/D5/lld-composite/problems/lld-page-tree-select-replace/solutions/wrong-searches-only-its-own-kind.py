class PageNode:
    def render(self):
        raise NotImplementedError

    def select(self, tag, cls):
        raise NotImplementedError

    def replace(self, old, fresh):
        raise NotImplementedError

    def copy(self):
        raise NotImplementedError


class Text(PageNode):
    def __init__(self, words):
        self._words = words

    def render(self):
        return self._words

    def select(self, tag, cls):
        return []

    def replace(self, old, fresh):
        return False

    def copy(self):
        return Text(self._words)


class Element(PageNode):
    def __init__(self, tag, classes):
        self._tag = tag
        self._classes = list(classes)
        self._nodes = []

    def append(self, node):
        self._nodes.append(node)

    def add_class(self, cls):
        if cls not in self._classes:
            self._classes.append(cls)

    def render(self):
        mark = f' class="{" ".join(self._classes)}"' if self._classes else ""
        inside = "".join(n.render() for n in self._nodes)
        return f"<{self._tag}{mark}>{inside}</{self._tag}>"

    def select(self, tag, cls):
        found = []
        if tag in ("*", self._tag) and (cls == "*" or cls in self._classes):
            found.append(self)
        for n in self._nodes:
            if isinstance(n, Element):
                found += n.select(tag, cls)
        return found

    def replace(self, old, fresh):
        for i, n in enumerate(self._nodes):
            if n is old:
                self._nodes[i] = fresh.copy()
                return True
            if n.replace(old, fresh):
                return True
        return False

    def copy(self):
        twin = Element(self._tag, self._classes)
        for n in self._nodes:
            twin.append(n.copy())
        return twin


# ---- The program around your classes. ----
class Frame(PageNode):
    def __init__(self):
        self.inner = None

    def append(self, node):
        self.inner = node

    def render(self):
        return "{" + (self.inner.render() if self.inner else "") + "}"

    def select(self, tag, cls):
        return self.inner.select(tag, cls) if self.inner else []

    def replace(self, old, fresh):
        if self.inner is None:
            return False
        if self.inner is old:
            self.inner = fresh.copy()
            return True
        return self.inner.replace(old, fresh)

    def copy(self):
        twin = Frame()
        twin.inner = self.inner.copy() if self.inner else None
        return twin


def main():
    nodes = {}
    for _ in range(int(input())):
        name, key, *rest = input().split()
        if name in ("element", "text", "frame"):
            if name == "element":
                classes = [] if rest[2] == "-" else rest[2].split(",")
                node = Element(rest[1], classes)
                classes.append("late")
            else:
                node = Text(rest[1]) if name == "text" else Frame()
            nodes[key] = node
            if rest[0] != "-":
                nodes[rest[0]].append(node)
        elif name == "render":
            print(nodes[key].render())
        elif name == "replace":
            print("replaced" if nodes[key].replace(nodes[rest[0]], nodes[rest[1]]) else "absent")
        else:
            found = nodes[key].select(rest[0], rest[1])
            print(len(found))
            for e in found:
                if name == "mark":
                    e.add_class(rest[2])
                else:
                    print(e.render())


main()
