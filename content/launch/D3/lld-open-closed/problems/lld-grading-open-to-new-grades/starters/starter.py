class Grade:
    def name(self):
        raise NotImplementedError

    def fits(self, marks):
        raise NotImplementedError


class AtLeast(Grade):
    def __init__(self, name, least):
        pass  # TODO

    def name(self):
        return ""

    def fits(self, marks):
        return False


class GradePolicy:
    def add_grade(self, grade):
        pass  # there is no place for it yet

    def grade_of(self, marks):
        if marks >= 75:
            return "a"
        if marks >= 60:
            return "b"
        if marks >= 40:
            return "c"
        return "f"

    def names(self):
        return ["a", "b", "c"]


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
