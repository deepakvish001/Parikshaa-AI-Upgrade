import sys


class PropShelf:
    def _add(self, word, index):
        for cut in range(len(word) + 1):
            node = 0
            for ch in word[cut:] + "{" + word:
                key = node * 27 + ord(ch) - 97
                nxt = self.child.get(key)
                if nxt is None:
                    nxt = len(self.last)
                    self.child[key] = nxt
                    self.last.append(index)
                else:
                    self.last[nxt] = index
                node = nxt

    def __init__(self, words):
        self.child = {}
        self.last = [-1]
        for index, word in enumerate(words):
            self._add(word, index)  # viz: word

    def latest(self, start, ending):
        node = 0
        for ch in ending + "{" + start:
            node = self.child.get(node * 27 + ord(ch) - 97, -1)
            if node < 0:
                break
        found = -1 if node < 0 else self.last[node]  # viz: ask
        return found


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    words = data[2:2 + n]
    shelf = PropShelf(words)
    out = []
    for i in range(q):
        out.append(shelf.latest(data[2 + n + 2 * i], data[3 + n + 2 * i]))
    print("\n".join(map(str, out)))


main()
