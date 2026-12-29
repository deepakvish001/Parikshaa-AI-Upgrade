class Node:
    def __init__(self, name):
        pass  # TODO

    def name(self):
        return ""

    def size(self):
        return 0

    def path(self):
        return ""

    def move_to(self, folder):
        return ""


class File(Node):
    def __init__(self, name, kb):
        super().__init__(name)


class Folder(Node):
    def names(self):
        return []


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
