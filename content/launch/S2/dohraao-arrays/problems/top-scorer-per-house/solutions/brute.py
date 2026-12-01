import sys

# Brute force: for every house, walk the whole list twice: once for the highest points in that
# house, once for the first student of that house with those points.
data = sys.stdin.read().split()
n, h = int(data[0]), int(data[1])
students = []
for i in range(n):
    students.append((data[2 + 3 * i], int(data[3 + 3 * i]), int(data[4 + 3 * i])))
for k in range(1, h + 1):
    top = -1
    for name, house, pts in students:
        if house == k and pts > top:
            top = pts
    if top == -1:
        print("NONE")
        continue
    for name, house, pts in students:
        if house == k and pts == top:
            print(name, pts)
            break
