class Painter:
    def row(self, gap, length):
        raise NotImplementedError


class Shape:
    def draw(self):
        raise NotImplementedError

    def grow(self, factor):
        raise NotImplementedError

    def cells(self):
        raise NotImplementedError


LIMIT = 20


class TextPainter(Painter):
    def __init__(self, mark):
        self._mark = mark

    def row(self, gap, length):
        return "." * gap + self._mark * length


class CodePainter(Painter):
    def row(self, gap, length):
        return f"{gap}.{length}x" if gap else f"{length}x"


class Box(Shape):
    def __init__(self, painter, width, height):
        self._painter = painter
        self._width, self._height = width, height

    def draw(self):
        if isinstance(self._painter, TextPainter):
            return [self._painter._mark * self._width] * self._height
        return [f"{self._width}x"] * self._height

    def grow(self, factor):
        if max(self._width, self._height) * factor > LIMIT:
            return False
        self._width *= factor
        self._height *= factor
        return True

    def cells(self):
        return self._width * self._height


class Stairs(Shape):
    def __init__(self, painter, steps):
        self._painter = painter
        self._steps = steps

    def draw(self):
        n = self._steps
        return [self._painter.row(n - i, i) for i in range(1, n + 1)]

    def grow(self, factor):
        if self._steps * factor > LIMIT:
            return False
        self._steps *= factor
        return True

    def cells(self):
        return self._steps * (self._steps + 1) // 2


# ---- The program around your classes. ----
class StitchPainter(Painter):
    def __init__(self):
        self.made = 0

    def row(self, gap, length):
        self.made += 1
        return f"{self.made}:{gap}+{length}"


class Comb(Shape):
    def __init__(self, painter, teeth):
        self.painter, self.teeth = painter, teeth

    def draw(self):
        return [self.painter.row(0, 1 if i % 2 else self.teeth) for i in range(self.teeth)]

    def grow(self, factor):
        return False

    def cells(self):
        return (self.teeth + 1) // 2 * self.teeth + self.teeth // 2


def main():
    painters, shapes = {}, {}
    for _ in range(int(input())):
        name, key, *a = input().split()
        if name == "text":
            painters[key] = TextPainter(a[0])
        elif name == "code":
            painters[key] = CodePainter()
        elif name == "stitch":
            painters[key] = StitchPainter()
        elif name == "box":
            shapes[key] = Box(painters[a[0]], int(a[1]), int(a[2]))
        elif name == "stairs":
            shapes[key] = Stairs(painters[a[0]], int(a[1]))
        elif name == "comb":
            shapes[key] = Comb(painters[a[0]], int(a[1]))
        elif name == "draw":
            for row in shapes[key].draw():
                print(row)
        elif name == "grow":
            print("yes" if shapes[key].grow(int(a[0])) else "no")
        else:
            print(shapes[key].cells())


main()
