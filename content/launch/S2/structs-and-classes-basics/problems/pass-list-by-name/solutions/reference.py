import sys


class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks


def pass_indexes(cls, p):
    # The indexes of every student with marks >= p, in input order.
    idx = []
    for i in range(len(cls)):
        cur = cls[i].marks
        if cur >= p:  # viz: check
            idx.append(i)  # viz: take
    return idx


def main():
    data = sys.stdin.read().split()
    n, p = int(data[0]), int(data[1])
    cls = []
    for k in range(n):
        cls.append(Student(data[2 + 2 * k], int(data[3 + 2 * k])))
    idx = pass_indexes(cls, p)
    out = []
    for i in idx:
        out.append(cls[i].name)
    if len(idx) == 0:
        out.append("NONE")
    out.append(str(len(idx)))
    sys.stdout.write("\n".join(out) + "\n")


main()
