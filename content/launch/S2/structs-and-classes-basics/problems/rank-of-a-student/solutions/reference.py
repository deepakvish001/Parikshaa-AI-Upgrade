import sys


class Student:
    def __init__(self, roll, name, marks):
        self.roll = roll
        self.name = name
        self.marks = marks


def find_roll(cls, roll):
    # Index of the student with this roll number, or -1 if there is none.
    at = -1
    for i in range(len(cls)):
        if cls[i].roll == roll:
            at = i  # viz: found
            break
    return at


def rank_of(cls, idx):
    # 1 + the number of students with strictly more marks. Equal marks share a rank.
    mine = cls[idx].marks
    more = 0
    for j in range(len(cls)):
        if cls[j].marks > mine:
            more += 1  # viz: more
    return more + 1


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
            line = "NOT FOUND"
        else:
            line = cls[at].name + " " + str(rank_of(cls, at))
        out.append(line)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
