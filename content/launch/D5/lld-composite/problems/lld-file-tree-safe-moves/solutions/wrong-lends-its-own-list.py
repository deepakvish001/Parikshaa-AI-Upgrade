class Node:
    def __init__(self, name):
        self._name = name
        self._folder = None

    def name(self):
        return self._name

    def size(self):
        raise NotImplementedError

    def path(self):
        if self._folder is None:
            return self._name
        return self._folder.path() + "/" + self._name

    def move_to(self, folder):
        up = folder
        while up is not None:
            if up is self:
                return "loop"
            up = up._folder
        if self._folder is folder:
            return "ok"
        if self._name in folder.names():
            return "taken"
        if self._folder is not None:
            self._folder._let_go(self)
        folder._take(self)
        self._folder = folder
        return "ok"


class File(Node):
    def __init__(self, name, kb):
        super().__init__(name)
        self._kb = kb

    def size(self):
        return self._kb


class Folder(Node):
    def __init__(self, name):
        super().__init__(name)
        self._nodes = []

    def size(self):
        return sum(n.size() for n in self._nodes)

    def names(self):
        if not hasattr(self, "_names"):
            self._names = []
        return self._names

    def _take(self, node):
        self._nodes.append(node)
        self.names().append(node.name())

    def _let_go(self, node):
        self._nodes.remove(node)
        if node.name() in self.names():
            self.names().remove(node.name())


# ---- The program around your classes. ----
class LogFile(Node):
    def __init__(self, name, kb):
        super().__init__(name)
        self.kb = kb

    def size(self):
        return self.kb


def main():
    nodes = {}
    for _ in range(int(input())):
        name, key, *rest = input().split()
        if name == "file":
            nodes[key] = File(rest[0], int(rest[1]))
        elif name == "folder":
            nodes[key] = Folder(rest[0])
        elif name == "log":
            nodes[key] = LogFile(rest[0], int(rest[1]))
        elif name == "move":
            print(nodes[key].move_to(nodes[rest[0]]))
        elif name == "size":
            print(nodes[key].size())
        elif name == "path":
            print(nodes[key].path())
        elif name == "names":
            nodes[key].names().clear()
            print(" ".join(nodes[key].names()) or "-")
        else:
            nodes[key].kb += int(rest[0])


main()
