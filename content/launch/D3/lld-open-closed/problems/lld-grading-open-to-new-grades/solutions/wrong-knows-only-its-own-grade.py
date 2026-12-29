class Grade:
    def name(self):
        raise NotImplementedError

    def fits(self, marks):
        raise NotImplementedError


class AtLeast(Grade):
    def __init__(self, name, least):
        self._name, self._least = name, least

    def name(self):
        return self._name

    def fits(self, marks):
        return marks >= self._least


class GradePolicy:
    def __init__(self):
        self._grades = [AtLeast("c", 40), AtLeast("b", 60), AtLeast("a", 75)]

    def add_grade(self, grade):
        self._grades.append(grade)

    def grade_of(self, marks):
        for grade in reversed(self._grades):
            if isinstance(grade, AtLeast) and grade.fits(marks):
                return grade.name()
        return "f"

    def names(self):
        return [grade.name() for grade in reversed(self._grades)]


# ---- The program around your classes. ----
class Between(Grade):
    def __init__(self, name, low, high):
        self._name, self._low, self._high = name, low, high

    def name(self):
        return self._name

    def fits(self, marks):
        return self._low <= marks <= self._high


def main():
    policy = GradePolicy()
    for _ in range(int(input())):
        command, *a = input().split()
        if command == "new":
            policy = GradePolicy()
        elif command == "atleast":
            policy.add_grade(AtLeast(a[0], int(a[1])))
        elif command == "between":
            policy.add_grade(Between(a[0], int(a[1]), int(a[2])))
        elif command == "grade":
            print(policy.grade_of(int(a[0])))
        else:
            print(" ".join(policy.names()))


main()
