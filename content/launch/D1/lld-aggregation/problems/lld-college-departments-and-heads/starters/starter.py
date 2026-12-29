class Teacher:
    def __init__(self, name):
        pass  # TODO

    def name(self):
        return ""

    def hours(self):
        return 0


class Department:
    def __init__(self, name):
        pass

    def open(self, name):
        return Department(name)

    def path(self):
        return ""

    def set_head(self, teacher):
        pass

    def head(self):
        return None

    def engage(self, teacher, hours):
        return False

    def hours(self):
        return 0

    def people(self):
        return []

    def close(self):
        pass


# ---- The program around your classes. ----
def main():
    departments, teachers = {}, {}
    for _ in range(int(input())):
        name, a, *rest = input().split()
        if name in ("top", "open", "teacher"):
            if a in (teachers if name == "teacher" else departments):
                print("taken")
            elif name == "teacher":
                teachers[a] = Teacher(a)
            elif name == "top":
                departments[a] = Department(rest[0])
            elif rest[0] not in departments:
                print("unknown")
            else:
                departments[a] = departments[rest[0]].open(rest[1])
            continue
        thing = (teachers if name == "load" else departments).get(a)
        teacher = teachers.get(rest[0]) if rest else None
        if thing is None or (rest and teacher is None):
            print("unknown")
        elif name == "head":
            thing.set_head(teacher)
        elif name == "engage":
            print("yes" if thing.engage(teacher, int(rest[1])) else "no")
        elif name == "who":
            print(thing.head().name() if thing.head() else "nobody")
        elif name == "path":
            print(thing.path())
        elif name in ("hours", "load"):
            print(thing.hours())
        elif name == "people":
            print(" ".join(thing.people()) or "-")
        else:
            thing.close()


main()
