class Teacher:
    def __init__(self, name):
        self._name = name
        self._room = None

    def name(self):
        return self._name

    def room(self):
        return self._room

    def take(self, room):
        if self._room is room:
            return False
        self.leave()
        self._room = room
        room.assign(self)
        return True

    def leave(self):
        if self._room is None:
            return False
        old, self._room = self._room, None
        old.clear()
        return True


class Room:
    def __init__(self, name):
        self._name = name
        self._teacher = None

    def name(self):
        return self._name

    def teacher(self):
        return self._teacher

    def assign(self, teacher):
        if self._teacher is teacher:
            return False
        self.clear()
        self._teacher = teacher
        teacher.take(self)
        return True

    def clear(self):
        if self._teacher is None:
            return False
        old, self._teacher = self._teacher, None
        old.leave()
        return True


# ---- The program around your classes. ----
def main():
    teachers, rooms = {}, {}

    def teacher(name):
        if name not in teachers:
            teachers[name] = Teacher(name)
        return teachers[name]

    def room(name):
        if name not in rooms:
            rooms[name] = Room(name)
        return rooms[name]

    for _ in range(int(input())):
        what, a, *b = input().split()
        if what == "room" or what == "teacher":
            partner = teacher(a).room() if what == "room" else room(a).teacher()
            print("-" if partner is None else partner.name())
            continue
        if what == "take":
            done = teacher(a).take(room(b[0]))
        elif what == "assign":
            done = room(a).assign(teacher(b[0]))
        elif what == "leave":
            done = teacher(a).leave()
        else:
            done = room(a).clear()
        print("yes" if done else "no")


main()
