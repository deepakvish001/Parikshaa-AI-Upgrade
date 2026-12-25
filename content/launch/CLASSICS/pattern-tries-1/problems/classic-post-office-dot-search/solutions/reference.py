import sys


class NameBook:
    def __init__(self):
        self.root = {}

    def add(self, word):
        node = self.root
        for ch in word:
            node = node.setdefault(ch, {})
        node["$"] = True

    def has(self, pattern):
        frontier = [self.root]
        for i, ch in enumerate(pattern):
            if ch == ".":
                frontier = [child for node in frontier for key, child in node.items() if key != "$"]
            else:
                frontier = [node[ch] for node in frontier if ch in node]
            if not frontier:  # viz: letter
                break
        return any("$" in node for node in frontier)


def main():
    data = sys.stdin.read().split()
    book = NameBook()
    for i in range(int(data[0])):
        op, text = data[1 + 2 * i], data[2 + 2 * i]
        if op == "add":
            book.add(text)
        else:
            print("yes" if book.has(text) else "no")


main()
