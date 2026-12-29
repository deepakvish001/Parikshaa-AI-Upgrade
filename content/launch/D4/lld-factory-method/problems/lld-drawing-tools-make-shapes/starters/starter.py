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
        return None  # TODO


class RectangleTool(Tool):
    def make_shape(self, left, top, width, height):
        return None


class SquareTool(Tool):
    def make_shape(self, left, top, width, height):
        return None


class Canvas:
    def use(self, tool):
        pass

    def drag(self, x1, y1, x2, y2):
        return False

    def labels(self):
        return []

    def total_area(self):
        return 0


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
