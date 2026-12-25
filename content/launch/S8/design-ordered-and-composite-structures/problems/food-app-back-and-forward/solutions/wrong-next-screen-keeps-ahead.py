import sys


class ScreenTrail:
    def __init__(self, home):
        self.pages = [home]
        self.at = 0

    def visit(self, page):
        before = self.pages[self.at]
        if self.at + 1 < len(self.pages) and self.pages[self.at + 1] == page:
            self.at += 1
            return page
        if page != before:
            del self.pages[self.at + 1:]
            self.pages.append(page)
            self.at += 1
        return self.pages[self.at]

    def back(self, steps):
        old = self.at
        self.at = max(0, old - steps)
        return self.pages[self.at]

    def forward(self, steps):
        old = self.at
        self.at = min(len(self.pages) - 1, old + steps)
        return self.pages[self.at]


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    trail = ScreenTrail(int(data[1]))
    out = []
    for i in range(q):
        op, x = data[2 + 2 * i], int(data[3 + 2 * i])
        if op == "V":
            out.append(trail.visit(x))
        elif op == "B":
            out.append(trail.back(x))
        else:
            out.append(trail.forward(x))
    print("\n".join(map(str, out)))


main()
