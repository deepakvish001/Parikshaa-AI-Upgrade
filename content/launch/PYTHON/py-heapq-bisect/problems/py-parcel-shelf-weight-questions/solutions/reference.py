import bisect
import sys


class Shelf:
    def __init__(self):
        self.items = []

    def put(self, w):
        bisect.insort(self.items, w)

    def take(self, w):
        i = bisect.bisect_left(self.items, w)
        if i < len(self.items) and self.items[i] == w:
            del self.items[i]
            return True
        return False

    def between(self, low, high):
        return bisect.bisect_right(self.items, high) - bisect.bisect_left(self.items, low)

    def lighter(self, w):
        return bisect.bisect_left(self.items, w)


def main():
    lines = sys.stdin.read().split("\n")
    shelves = [Shelf(), Shelf()]
    out = []
    for line in lines[1:1 + int(lines[0])]:
        p = line.split()
        s = shelves[int(p[0])]
        values = [int(x) for x in p[2:]]
        if p[1] == "put":
            s.put(*values)
        elif p[1] == "take":
            out.append("yes" if s.take(*values) else "no")
        elif p[1] == "between":
            out.append(str(s.between(*values)))
        else:
            out.append(str(s.lighter(*values)))
    print("\n".join(out))


main()
