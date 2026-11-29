import sys


class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks


def topper_index(cls):
    # Keep the index of the best record. Strict > keeps the first one on a tie.
    best = 0
    for i in range(1, len(cls)):
        cur = cls[i].marks
        best_marks = cls[best].marks
        if cur > best_marks:  # viz: check
            best = i  # viz: move
    return best


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    cls = []
    for k in range(n):
        cls.append(Student(data[1 + 2 * k], int(data[2 + 2 * k])))
    b = topper_index(cls)
    top = cls[b]
    sys.stdout.write(top.name + " " + str(top.marks) + "\n")  # viz: print


main()
