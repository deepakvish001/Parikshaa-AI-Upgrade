class Way:
    def deliver(self, text):
        raise NotImplementedError


class Student:
    def __init__(self, name):
        self._name = name
        self._marks = {}

    def name(self):
        return self._name

    def add_mark(self, subject, mark):
        self._marks[subject] = mark

    def average(self):
        return sum(self._marks.values()) // len(self._marks) if self._marks else 0

    def passed(self):
        return bool(self._marks) and min(self._marks.values()) >= 35


class ResultOffice:
    def __init__(self):
        self._ways = []
        self._texts = {}

    def add_way(self, way):
        self._ways.append(way)

    def send(self, student):
        text = f"{student.name()} {student.average()} {'pass' if student.passed() else 'fail'}"
        text = self._texts.setdefault(student.name(), text)
        delivered = 0
        for way in self._ways:
            if way.deliver(text):
                delivered += 1
        return delivered


# ---- The program around your classes. ----
class LimitedWay(Way):
    def __init__(self, kind, limit):
        self.kind, self.left = kind, limit

    def deliver(self, text):
        if self.left == 0:
            return False
        self.left -= 1
        print(f"{self.kind}: {text}")
        return True


def main():
    offices = {"day": ResultOffice(), "night": ResultOffice()}
    students = {}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "way":
            offices[a[0]].add_way(LimitedWay(a[1], int(a[2])))
            continue
        who = a[1] if name == "send" else a[0]
        if who not in students:
            students[who] = Student(who)
        if name == "mark":
            students[who].add_mark(a[1], int(a[2]))
        elif name == "average":
            print(students[who].average())
        else:
            print("sent", offices[a[0]].send(students[who]))


main()
