import sys

# Bug: starts with a made-up topper ("", 0) and replaces only on strictly more marks.
# If every student has 0 marks, nobody beats the made-up one and an empty line is printed.
data = sys.stdin.read().split()
n = int(data[0])
best_name, best_marks = "", 0
for i in range(n):
    name, marks = data[1 + 2 * i], int(data[2 + 2 * i])
    if marks > best_marks:
        best_name, best_marks = name, marks
print(best_name)
