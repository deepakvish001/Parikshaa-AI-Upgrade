class Shape:
    def label(self):
        raise NotImplementedError

    def area(self):
        raise NotImplementedError


class Rectangle(Shape):
    def __init__(self, width, height):
        self.width, self.height = width, height

    def label(self):
        return "rectangle"

    def area(self):
        return self.width * self.height


class Square(Shape):
    def __init__(self, side):
        self.side = side

    def label(self):
        return "square"

    def area(self):
        return self.side * self.side


class Tool:
    def make_shape(self, left, top, width, height):
        raise NotImplementedError

    def drag(self, x1, y1, x2, y2):
        left, top = min(x1, x2), min(y1, y2)
        width, height = abs(x1 - x2), abs(y1 - y2)
        if width == 0 or height == 0:
            return None
        return self.make_shape(left, top, width, height)


class RectangleTool(Tool):
    def make_shape(self, left, top, width, height):
        return Rectangle(width, height)


class SquareTool(Tool):
    def make_shape(self, left, top, width, height):
        return Square(min(width, height))


class Canvas:
    def __init__(self):
        self._tool = None
        self._shapes = []

    def use(self, tool):
        self._tool = tool

    def drag(self, x1, y1, x2, y2):
        if self._tool is None:
            return False
        width, height = abs(x1 - x2), abs(y1 - y2)
        if width == 0 or height == 0:
            return False
        if isinstance(self._tool, RectangleTool):
            shape = Rectangle(width, height)
        elif isinstance(self._tool, SquareTool):
            shape = Square(min(width, height))
        else:
            return False
        self._shapes.append(shape)
        return True

    def labels(self):
        return [s.label() for s in self._shapes]

    def total_area(self):
        return sum(s.area() for s in self._shapes)


# ---- The program around your classes. ----
class Stamp(Shape):
    def __init__(self, text):
        self.text = text

    def label(self):
        return self.text

    def area(self):
        return 1


class StampTool(Tool):
    def make_shape(self, left, top, width, height):
        return Stamp(f"stamp-{left}-{top}-{width}x{height}")


def main():
    tools = {"rectangle": RectangleTool(), "square": SquareTool(), "stamp": StampTool()}
    canvas = Canvas()
    canvases = {"main": canvas}
    for _ in range(int(input())):
        name, *rest = input().split()
        if name == "open":
            canvas = canvases.setdefault(rest[0], Canvas())
        elif name == "use":
            canvas.use(tools[rest[0]])
        elif name == "drag":
            print("yes" if canvas.drag(*map(int, rest)) else "no")
        elif name == "labels":
            print(" ".join(canvas.labels()) or "-")
        else:
            print(canvas.total_area())


main()
