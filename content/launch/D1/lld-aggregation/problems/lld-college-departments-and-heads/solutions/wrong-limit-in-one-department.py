class Teacher:
    LIMIT = 20

    def __init__(self, name):
        self._name = name
        self._hours = 0

    def name(self):
        return self._name

    def hours(self):
        return self._hours

    def change_hours(self, change):
        if self._hours + change > self.LIMIT:
            return False
        self._hours += change
        return True


class Department:
    def __init__(self, name):
        self._name = name
        self._parent = None
        self._children = []
        self._head = None
        self._teaching = {}  # teacher -> hours here

    def open(self, name):
        child = Department(name)
        child._parent = self
        self._children.append(child)
        return child

    def path(self):
        return f"{self._parent.path()}/{self._name}" if self._parent else self._name

    def set_head(self, teacher):
        self._head = teacher

    def head(self):
        if self._head is None and self._parent is not None:
            return self._parent.head()
        return self._head

    def engage(self, teacher, hours):
        if hours > teacher.LIMIT:
            return False
        teacher._hours += hours - self._teaching.get(teacher, 0)
        self._teaching[teacher] = hours
        return True

    def hours(self):
        return sum(self._teaching.values()) + sum(child.hours() for child in self._children)

    def people(self):
        names = set()
        self._collect(names)
        return sorted(names)

    def _collect(self, names):
        if self._head is not None:
            names.add(self._head.name())
        names.update(teacher.name() for teacher in self._teaching)
        for child in self._children:
            child._collect(names)

    def close(self):
        for child in list(self._children):
            child.close()
        for teacher, hours in self._teaching.items():
            teacher.change_hours(-hours)
        self._teaching = {}
        self._head = None
        if self._parent is not None:
            self._parent._children = [c for c in self._parent._children if c is not self]
            self._parent = None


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
