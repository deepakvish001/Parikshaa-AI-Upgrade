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
        pass  # TODO

    def render(self):
        return ""

    def select(self, tag, cls):
        return []

    def replace(self, old, fresh):
        return False

    def copy(self):
        return self


class Element(PageNode):
    def __init__(self, tag, classes):
        pass

    def append(self, node):
        pass

    def add_class(self, cls):
        pass

    def render(self):
        return ""

    def select(self, tag, cls):
        return []

    def replace(self, old, fresh):
        return False

    def copy(self):
        return self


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
