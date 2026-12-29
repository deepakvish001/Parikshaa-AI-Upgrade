class Teacher:
    def __init__(self, name):
        pass  # TODO

    def name(self):
        return ""

    def room(self):
        return None

    def take(self, room):
        return False

    def leave(self):
        return False


class Room:
    def __init__(self, name):
        pass

    def name(self):
        return ""

    def teacher(self):
        return None

    def assign(self, teacher):
        return False

    def clear(self):
        return False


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
