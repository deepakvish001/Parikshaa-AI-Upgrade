class Snapshot:
    def title(self):
        raise NotImplementedError


class Pad:
    def draw(self, shape, color):
        pass  # TODO

    def recolor(self, place, color):
        return False

    def picture(self):
        return []

    def save(self, title):
        return None  # a Snapshot

    def restore(self, snapshot):
        return False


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
