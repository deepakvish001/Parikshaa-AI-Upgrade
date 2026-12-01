import sys


class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks


def topper_index(cls):
    # Return the index of the student with the highest marks.
    # On a tie, return the index of the first such student.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    cls = []
    for k in range(n):
        cls.append(Student(data[1 + 2 * k], int(data[2 + 2 * k])))
    b = topper_index(cls)
    sys.stdout.write(cls[b].name + " " + str(cls[b].marks) + "\n")


main()
