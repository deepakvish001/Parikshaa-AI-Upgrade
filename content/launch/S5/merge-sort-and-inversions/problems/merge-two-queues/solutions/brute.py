import sys

# Brute force: put every student in one list and sort by (height, queue, place).
# Queue "A" < "B" as strings, so on equal heights A comes first, and the place keeps each queue's order.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
students = []
for i in range(n):
    students.append((int(data[2 + i]), "A", i + 1))
for j in range(m):
    students.append((int(data[2 + n + j]), "B", j + 1))
students.sort()
print(" ".join(q + str(p) for h, q, p in students))
