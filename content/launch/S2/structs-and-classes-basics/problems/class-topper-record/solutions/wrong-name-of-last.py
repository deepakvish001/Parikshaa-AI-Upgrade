import sys


class Student:
    def __init__(self, name, marks):
        self.name = name
        self.marks = marks


# Wrong: keeps only the best marks, not the index. After the loop, s is the LAST student,
# so it prints the right marks with the last student's name.
data = sys.stdin.read().split()
n = int(data[0])
cls = [Student(data[1 + 2 * k], int(data[2 + 2 * k])) for k in range(n)]
best_marks = cls[0].marks
for s in cls:
    if s.marks > best_marks:
        best_marks = s.marks
print(s.name, best_marks)
