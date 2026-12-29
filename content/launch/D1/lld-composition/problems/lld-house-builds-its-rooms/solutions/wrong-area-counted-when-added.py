class Room:
    def __init__(self, name, length, width):
        self.name, self._length, self._width = name, length, width
        self._standing = True

    def area(self):
        return self._length * self._width

    def widen(self, metres):
        self._width += metres

    def pull_down(self):
        self._standing = False

    def is_standing(self):
        return self._standing


class House:
    def __init__(self):
        self._rooms = []

    def add_room(self, name, length, width):
        if self.room(name) is not None:
            return False
        self._rooms.append(Room(name, length, width))
        self._rooms[-1].first_area = length * width
        return True

    def room(self, name):
        for r in self._rooms:
            if r.name == name:
                return r
        return None

    def area(self):
        return sum(r.first_area for r in self._rooms)

    def remove_room(self, name):
        r = self.room(name)
        if r is None:
            return False
        r.pull_down()
        self._rooms.remove(r)
        return True

    def pull_down(self):
        for r in self._rooms:
            r.pull_down()
        self._rooms.clear()


# ---- The program around your classes. ----
def main():
    houses = {"a": House(), "b": House()}
    held = None
    for _ in range(int(input())):
        name, *a = input().split()
        h = houses[a[0]] if a else None
        if name == "add":
            print("yes" if h.add_room(a[1], int(a[2]), int(a[3])) else "no")
        elif name == "remove":
            print("yes" if h.remove_room(a[1]) else "no")
        elif name == "area":
            print(h.area())
        elif name == "down":
            h.pull_down()
        elif name == "look":
            print("nowhere" if held is None else "standing" if held.is_standing() else "gone")
        else:
            room = h.room(a[1])
            if room is None:
                print("none")
                continue
            if name == "widen":
                room.widen(int(a[2]))
            else:
                held = room
            print(room.area())


main()
