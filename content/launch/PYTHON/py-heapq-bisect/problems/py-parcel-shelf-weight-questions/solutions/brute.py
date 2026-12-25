import sys


class Shelf:
    def __init__(self):
        self.items = []

    def put(self, w):
        self.items.append(w)

    def take(self, w):
        if w in self.items:
            self.items.remove(w)
            return True
        return False

    def between(self, low, high):
        total = 0
        for x in self.items:
            if low <= x <= high:
                total += 1
        return total

    def lighter(self, w):
        total = 0
        for x in self.items:
            if x < w:
                total += 1
        return total


lines = sys.stdin.read().split("\n")
shelves = [Shelf(), Shelf()]
for line in lines[1:1 + int(lines[0])]:
    p = line.split()
    s = shelves[int(p[0])]
    values = [int(x) for x in p[2:]]
    if p[1] == "put":
        s.put(*values)
    elif p[1] == "take":
        print("yes" if s.take(*values) else "no")
    elif p[1] == "between":
        print(s.between(*values))
    else:
        print(s.lighter(*values))
