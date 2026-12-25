import sys


class Node:
    def __init__(self, folder):
        self.folder = folder
        self.total = 0
        self.kids = {}


class BillFolders:
    def __init__(self):
        self.root = Node(True)

    def chain(self, names):
        nodes = [self.root]
        for name in names:
            child = nodes[-1].kids.get(name)
            if child is None:
                return None
            nodes.append(child)
        return nodes

    def save(self, path, amount):
        names = path[1:].split("/")
        node = self.root
        for i, name in enumerate(names):
            node = node.kids.get(name)
            if node is None:
                break
            if node.folder == (i == len(names) - 1):
                return 0
        node = self.root
        nodes = [node]
        for i, name in enumerate(names):
            if name not in node.kids:
                node.kids[name] = Node(i < len(names) - 1)
            node = node.kids[name]
            nodes.append(node)
        change = amount - node.total
        for each in nodes:
            each.total += change
        return 1  # viz: save

    def total(self, path):
        nodes = self.chain([x for x in path.split("/") if x])
        found = nodes[-1].total if nodes else 0
        return found  # viz: ask

    def move(self, src, dst):
        a, b = src[1:].split("/"), dst[1:].split("/")
        old = self.chain(a)
        new = self.chain(b[:-1])
        if not old or not new or not new[-1].folder or b[-1] in new[-1].kids or b[:len(a)] == a:
            return 0
        node = old[-1]
        total, todo = 0, [node]
        while todo:
            each = todo.pop()
            if each.folder:
                todo.extend(each.kids.values())
            else:
                total += each.total
        node.total = total
        del old[-2].kids[a[-1]]
        for each in old[:-1]:
            each.total -= node.total
        new[-1].kids[b[-1]] = node
        for each in new:
            each.total += node.total
        return 1  # viz: move


def main():
    data = iter(sys.stdin.read().split())
    folders = BillFolders()
    out = []
    for _ in range(int(next(data))):
        op = next(data)
        path = next(data)
        if op == "S":
            out.append(folders.save(path, int(next(data))))
        elif op == "T":
            out.append(folders.total(path))
        else:
            out.append(folders.move(path, next(data)))
    print("\n".join(map(str, out)))


main()
