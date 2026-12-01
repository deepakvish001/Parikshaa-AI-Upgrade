import sys

out = []


class Rect:
    """One rectangle: its corners are the fields, the measurements are methods."""

    def __init__(self, x1, y1, x2, y2):
        self.x1 = x1
        self.y1 = y1
        self.x2 = x2
        self.y2 = y2

    def width(self):
        return self.x2 - self.x1

    def height(self):
        return self.y2 - self.y1

    def area(self):
        return self.width() * self.height()

    def perimeter(self):
        return 2 * (self.width() + self.height())


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for i in range(t):
        x1, y1, x2, y2 = (int(v) for v in data[1 + 4 * i: 5 + 4 * i])
        r = Rect(x1, y1, x2, y2)            # viz: make
        area = r.area()                     # viz: area
        per = r.perimeter()                 # viz: perimeter
        out.append(f"{area} {per}")         # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
