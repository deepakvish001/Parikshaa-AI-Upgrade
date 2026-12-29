class Snapshot:
    def title(self):
        raise NotImplementedError


class _Sealed(Snapshot):
    def __init__(self, owner, title, shapes):
        self._owner, self._title, self._shapes = owner, title, shapes

    def title(self):
        return self._title


class Pad:
    def __init__(self):
        self._shapes = []

    def draw(self, shape, color):
        self._shapes.append([shape, color])

    def recolor(self, place, color):
        if place > len(self._shapes):
            return False
        self._shapes[place - 1][1] = color
        return True

    def picture(self):
        return [f"{shape}:{color}" for shape, color in self._shapes]

    def save(self, title):
        return _Sealed(self, title, [list(s) for s in self._shapes])

    def restore(self, snapshot):
        if not isinstance(snapshot, _Sealed) or snapshot._owner is not self:
            return False
        self._shapes = [list(s) for s in snapshot._shapes]
        return True


# ---- The program around your classes. ----
class Blank(Snapshot):
    def title(self):
        return "blank"


def give(pad, snapshot):
    if snapshot is None:
        return "none"
    return snapshot.title() + (" yes" if pad.restore(snapshot) else " no")


def main():
    pads = [Pad(), Pad()]
    pad, kept = pads[0], {}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "pad":
            pad = pads[int(a[0]) - 1]
        elif name == "draw":
            pad.draw(a[0], a[1])
        elif name == "recolor":
            print("yes" if pad.recolor(int(a[0]), a[1]) else "no")
        elif name == "show":
            print(" ".join(pad.picture()) or "-")
        elif name == "save":
            kept[a[0]] = pad.save(a[0])
        elif name == "restore":
            print(give(pad, kept.get(a[0])))
        else:
            print(give(pad, Blank()))


main()
