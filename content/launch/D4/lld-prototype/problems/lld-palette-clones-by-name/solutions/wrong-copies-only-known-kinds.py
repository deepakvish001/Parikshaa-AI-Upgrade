class Widget:
    def clone(self):
        raise NotImplementedError

    def resize(self, width):
        raise NotImplementedError

    def show(self):
        raise NotImplementedError


class Button(Widget):
    def __init__(self, label, width):
        self._label, self._width = label, width

    def clone(self):
        return Button(self._label, self._width)

    def resize(self, width):
        self._width = width

    def show(self):
        return f"button:{self._label}:{self._width}"


class Slider(Widget):
    def __init__(self, low, high, width):
        self._low, self._high = low, high
        self.resize(width)

    def clone(self):
        return Slider(self._low, self._high, self._width)

    def resize(self, width):
        self._width = max(20, width)

    def show(self):
        return f"slider:{self._low}-{self._high}:{self._width}"


class Palette:
    def __init__(self):
        self._saved = {}

    def save(self, name, widget):
        self._saved[name] = widget.clone()

    def create(self, name):
        widget = self._saved.get(name)
        if isinstance(widget, Button):
            return Button(widget._label, widget._width)
        if isinstance(widget, Slider):
            return Slider(widget._low, widget._high, widget._width)
        return None

    def remove(self, name):
        return self._saved.pop(name, None) is not None

    def names(self):
        return sorted(self._saved)


# ---- The program around your classes. ----
class Stamp(Widget):
    def __init__(self, text, width, times=0):
        self.text, self.width, self.times = text, width, times

    def clone(self):
        return Stamp(self.text, self.width, self.times)

    def resize(self, width):
        self.width = width
        self.times += 1

    def show(self):
        return f"stamp:{self.text}:{self.width}:{self.times}"


def main():
    palettes = {"1": Palette(), "2": Palette()}
    screen = []

    def at(number):
        i = int(number)
        return screen[i - 1] if i <= len(screen) else None

    for _ in range(int(input())):
        name, *a = input().split()
        if name == "button":
            screen.append(Button(a[0], int(a[1])))
        elif name == "slider":
            screen.append(Slider(int(a[0]), int(a[1]), int(a[2])))
        elif name == "stamp":
            screen.append(Stamp(a[0], int(a[1])))
        elif name == "create":
            widget = palettes[a[0]].create(a[1])
            if widget is not None:
                screen.append(widget)
            print("none" if widget is None else widget.show())
        elif name == "remove":
            print("yes" if palettes[a[0]].remove(a[1]) else "no")
        elif name == "names":
            print(" ".join(palettes[a[0]].names()) or "-")
        else:
            widget = at(a[2] if name == "save" else a[0])
            if widget is None:
                print("none")
            elif name == "save":
                palettes[a[0]].save(a[1], widget)
            elif name == "resize":
                widget.resize(int(a[1]))
            else:
                print(widget.show())


main()
