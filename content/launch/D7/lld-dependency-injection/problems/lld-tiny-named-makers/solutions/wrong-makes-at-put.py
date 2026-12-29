# A part has describe(). A maker is a function: maker(container) returns a new part.
class Container:
    def __init__(self):
        self._makers = {}

    def put(self, name, maker):
        is_new = name not in self._makers
        try:
            part = maker(self)
            self._makers[name] = lambda container: part
        except ValueError:
            self._makers[name] = maker
        return is_new

    def get(self, name):
        if name not in self._makers:
            raise ValueError("unknown " + name)
        return self._makers[name](self)

    def has(self, name):
        return name in self._makers

    def names(self):
        return sorted(self._makers)


# ---- The program around your classes. ----
made = 0


class Thing:
    def __init__(self, name, needs):
        global made
        made += 1
        self.text = f"{name}#{made}"
        if needs:
            self.text += "(" + ",".join(show(x) for x in needs) + ")"

    def describe(self):
        return self.text


def show(part):
    return part.describe() if part else "nothing"


def maker_of(name, needs):
    return lambda container: Thing(name, [container.get(x) for x in needs])


def main():
    boxes = {"left": Container(), "right": Container()}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "put":
            print("new" if boxes[a[0]].put(a[1], maker_of(a[1], a[3:])) else "replaced")
        elif name == "both":
            maker = maker_of(a[0], a[2:])
            for box in boxes.values():
                print("new" if box.put(a[0], maker) else "replaced")
        elif name == "get":
            try:
                print(show(boxes[a[0]].get(a[1])))
            except ValueError as e:
                print(e)
        elif name == "has":
            print("yes" if boxes[a[0]].has(a[1]) else "no")
        else:
            names = boxes[a[0]].names()
            print(" ".join(names) or "-")
            names.clear()


main()
