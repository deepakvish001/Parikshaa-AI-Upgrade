class Repeat:
    def days(self, first):
        raise NotImplementedError


class Once(Repeat):
    def days(self, first):
        return []


class Every(Repeat):
    def __init__(self, gap, times):
        pass  # TODO

    def days(self, first):
        return []


class RoomBooker:
    def add_room(self, room):
        return False

    def book(self, room, repeat, first, start, end):
        return 0

    def skip_day(self, number, day):
        return False

    def cancel(self, number):
        return 0

    def busy(self, room, day):
        return []

    def free(self, day, start, end):
        return []


# ---- The program around your classes. ----
class Rota(Repeat):
    def __init__(self):
        self.offsets, self.list = [], []

    def days(self, first):
        self.list[:] = [first + d for d in self.offsets]
        return self.list


def show(x):
    if isinstance(x, bool):
        return "yes" if x else "no"
    return (" ".join(x) or "-") if isinstance(x, list) else x


def main():
    desk, rota = RoomBooker(), Rota()
    for _ in range(int(input())):
        name, *w = input().split()
        if name == "room":
            print(show(desk.add_room(w[0])))
        elif name in ("once", "every", "rota"):
            first, start, end, *more = map(int, w[1:])
            rota.offsets = more[1:]
            repeat = Once() if name == "once" else Every(*more) if name == "every" else rota
            print(desk.book(w[0], repeat, first, start, end))
        elif name == "skip":
            print(show(desk.skip_day(int(w[0]), int(w[1]))))
        elif name == "cancel":
            print(desk.cancel(int(w[0])))
        elif name == "busy":
            print(show(desk.busy(w[0], int(w[1]))))
        else:
            print(show(desk.free(*map(int, w))))


main()
