class Frame:
    def width(self):
        raise NotImplementedError

    def height(self):
        raise NotImplementedError

    def price(self):
        raise NotImplementedError

    def with_width(self, w):
        raise NotImplementedError

    def with_height(self, h):
        raise NotImplementedError


class PhotoFrame(Frame):
    def __init__(self, width, height):
        self._width, self._height = width, height

    def width(self):
        return self._width

    def height(self):
        return self._height

    def price(self):
        return 6 * (self._width + self._height) + 20

    def with_width(self, w):
        self._width = w
        return self

    def with_height(self, h):
        return PhotoFrame(self._width, h)


class SquareFrame(Frame):
    def __init__(self, side):
        self._side = side

    def width(self):
        return self._side

    def height(self):
        return self._side

    def price(self):
        return 12 * self._side

    def with_width(self, w):
        return self if w == self._side else PhotoFrame(w, self._side)

    def with_height(self, h):
        return self if h == self._side else PhotoFrame(self._side, h)


# ---- The program around your classes. ----
def fit(frame, w, h):
    fitted = frame.with_width(w).with_height(h)
    return fitted.price() if (fitted.width(), fitted.height()) == (w, h) else "broken"


def main():
    frames = {}
    for _ in range(int(input())):
        what, name, *a = input().split()
        if what == "photo":
            frames[name] = PhotoFrame(int(a[0]), int(a[1]))
        elif what == "square":
            frames[name] = SquareFrame(int(a[0]))
        elif what == "wide":
            frames[name] = frames[a[0]].with_width(int(a[1]))
        elif what == "high":
            frames[name] = frames[a[0]].with_height(int(a[1]))
        elif what == "show":
            f = frames[name]
            print(f.width(), f.height(), f.price())
        else:
            print(fit(frames[name], int(a[0]), int(a[1])))


main()
