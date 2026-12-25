import sys

data = sys.stdin.read().split()
n = int(data[0])
paid = 0
fine = 0
marks = ""
table = {("1", "0"): (1, 0, "O"), ("1", "1"): (1, 0, "O"), ("0", "0"): (0, 50, "X"), ("0", "1"): (0, 20, "X")}
rows = []
for i in range(n):
    rows.append((data[1 + 2 * i], data[2 + 2 * i]))
for row in rows:
    a, b, c = table[row]
    paid += a
    fine += b
    marks += c
print(paid)
print(fine)
print(marks)
