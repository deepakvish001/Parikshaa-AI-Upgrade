class Way:
    def deliver(self, text):
        raise NotImplementedError


# The old classes: the student writes and sends the SMS, the office has one phone.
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

    def send_sms(self, phone):
        word = "pass" if self.passed() else "fail"
        return phone.deliver(f"{self._name} {self.average()} {word}")


class ResultOffice:
    def __init__(self):
        self._phone = None

    def add_way(self, way):
        self._phone = way  # TODO: there may be many ways now

    def send(self, student):
        if self._phone is None:
            return 0
        return 1 if student.send_sms(self._phone) else 0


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
