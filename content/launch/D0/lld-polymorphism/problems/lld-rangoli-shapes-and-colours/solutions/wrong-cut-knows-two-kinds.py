class Shape:
    def contains(self, x, y):
        raise NotImplementedError


class Circle(Shape):
    def __init__(self, cx, cy, r):
        self.cx, self.cy, self.r = cx, cy, r

    def contains(self, x, y):
        return (x - self.cx) ** 2 + (y - self.cy) ** 2 <= self.r ** 2


class Rect(Shape):
    def __init__(self, x1, y1, x2, y2):
        self.x1, self.y1, self.x2, self.y2 = x1, y1, x2, y2

    def contains(self, x, y):
        return self.x1 <= x <= self.x2 and self.y1 <= y <= self.y2


class Cut(Shape):
    def __init__(self, outer, inner):
        self.outer, self.inner = outer, inner

    def contains(self, x, y):
        hole = isinstance(self.inner, (Circle, Rect)) and self.inner.contains(x, y)
        return self.outer.contains(x, y) and not hole


class Rangoli:
    def __init__(self):
        self._layers = []

    def add(self, colour, shape):
        self._layers.append((colour, shape))

    def colour_at(self, x, y):
        for colour, shape in reversed(self._layers):
            if shape.contains(x, y):
                return colour
        return "floor"

    def layers_at(self, x, y):
        return sum(1 for _, shape in self._layers if shape.contains(x, y))


# ---- The program around your classes. ----
class Diamond(Shape):
    def __init__(self, cx, cy, r):
        self.cx, self.cy, self.r = cx, cy, r

    def contains(self, x, y):
        return abs(x - self.cx) + abs(y - self.cy) <= self.r


def main():
    rangoli, shapes = Rangoli(), []
    kinds = {"circle": Circle, "rect": Rect, "diamond": Diamond}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "colour":
            print(rangoli.colour_at(int(a[0]), int(a[1])))
        elif name == "layers":
            print(rangoli.layers_at(int(a[0]), int(a[1])))
        else:
            n = [int(x) for x in a[1:]]
            shapes.append(Cut(shapes[n[0] - 1], shapes[n[1] - 1]) if name == "cut" else kinds[name](*n))
            rangoli.add(a[0], shapes[-1])


main()
