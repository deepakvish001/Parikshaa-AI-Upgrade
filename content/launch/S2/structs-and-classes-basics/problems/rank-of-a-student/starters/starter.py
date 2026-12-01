import sys


class Student:
    def __init__(self, roll, name, marks):
        self.roll = roll
        self.name = name
        self.marks = marks


def find_roll(cls, roll):
    # Return the index of the student with this roll number.
    # Return -1 if no student has this roll number.
    # TODO: your code here
    return -1


def rank_of(cls, idx):
    # Return the rank of cls[idx]: 1 + the number of students with strictly more marks.
    # TODO: your code here
    return 1


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    cls = []
    for k in range(n):
        cls.append(Student(int(data[1 + 3 * k]), data[2 + 3 * k], int(data[3 + 3 * k])))
    pos = 1 + 3 * n
    q = int(data[pos])
    out = []
    for k in range(q):
        roll = int(data[pos + 1 + k])
        at = find_roll(cls, roll)
        if at == -1:
            out.append("NOT FOUND")
        else:
            out.append(cls[at].name + " " + str(rank_of(cls, at)))
    sys.stdout.write("\n".join(out) + "\n")


main()
