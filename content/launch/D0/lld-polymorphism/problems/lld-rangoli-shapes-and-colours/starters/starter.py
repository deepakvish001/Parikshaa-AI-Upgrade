class Shape:
    def contains(self, x, y):
        raise NotImplementedError


class Circle(Shape):
    def __init__(self, cx, cy, r):
        pass  # TODO

    def contains(self, x, y):
        return False


class Rect(Shape):
    def __init__(self, x1, y1, x2, y2):
        pass

    def contains(self, x, y):
        return False


class Cut(Shape):
    def __init__(self, outer, inner):
        pass

    def contains(self, x, y):
        return False


class Rangoli:
    def add(self, colour, shape):
        pass

    def colour_at(self, x, y):
        return ""

    def layers_at(self, x, y):
        return 0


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
