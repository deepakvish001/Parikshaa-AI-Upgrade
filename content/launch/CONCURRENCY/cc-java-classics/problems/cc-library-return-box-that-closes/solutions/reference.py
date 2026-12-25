import sys
from collections import deque


class Box:
    def __init__(self, cap):
        self.cap = cap
        self.books = deque()
        self.givers = deque()
        self.takers = 0
        self.closed = False

    def put(self, x):
        if self.closed:
            return [f"no {x}"]
        if self.takers > 0:
            self.takers -= 1
            return [f"in {x}", f"got {x}"]
        if len(self.books) == self.cap:
            self.givers.append(x)
            return []
        self.books.append(x)
        return [f"in {x}"]

    def take(self):
        if not self.books:
            if self.closed:
                return ["end"]
            self.takers += 1
            return []
        out = [f"got {self.books.popleft()}"]
        if self.givers:
            y = self.givers.popleft()
            self.books.append(y)
            out.append(f"in {y}")
        return out

    def close(self):
        out = ["closed"] + [f"no {y}" for y in self.givers] + ["end"] * self.takers
        self.closed = True
        self.givers.clear()
        self.takers = 0
        return out


def main():
    lines = sys.stdin.read().split("\n")
    cap, q = map(int, lines[0].split())
    box = Box(cap)
    for row in lines[1:q + 1] + ["C"]:
        w = row.split()
        if w[0] == "P":
            done = box.put(int(w[1]))
        elif w[0] == "T":
            done = box.take()
        else:
            done = box.close()
        print(", ".join(sorted(done)) or "waits", "|", len(box.books))


main()
