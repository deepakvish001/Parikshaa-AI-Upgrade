import sys


class Student:
    def __init__(self, roll, name, marks):
        self.roll = roll
        self.name = name
        self.marks = marks


def find_roll(cls, roll):
    for i in range(len(cls)):
        if cls[i].roll == roll:
            return i
    return -1


# Wrong: counts only the students BEFORE idx in the list, as if the list were sorted by marks.
# A student further down the list with more marks is missed.
def rank_of(cls, idx):
    more = 0
    for j in range(idx):
        if cls[j].marks > cls[idx].marks:
            more += 1
    return more + 1


data = sys.stdin.read().split()
n = int(data[0])
cls = [Student(int(data[1 + 3 * k]), data[2 + 3 * k], int(data[3 + 3 * k])) for k in range(n)]
pos = 1 + 3 * n
q = int(data[pos])
out = []
for k in range(q):
    at = find_roll(cls, int(data[pos + 1 + k]))
    out.append("NOT FOUND" if at == -1 else cls[at].name + " " + str(rank_of(cls, at)))
print("\n".join(out))
