import sys

# Brute force: for every query build a whole new list, taking box j's count for box i,
# box i's count for box j, and every other box as it was.
data = sys.stdin.read().split()
n = int(data[0])
shelves = [int(x) for x in data[1:1 + n]]
q = int(data[1 + n])
for k in range(q):
    i = int(data[2 + n + 2 * k]) - 1
    j = int(data[3 + n + 2 * k]) - 1
    new_shelves = []
    for box in range(n):
        if box == i:
            new_shelves.append(shelves[j])
        elif box == j:
            new_shelves.append(shelves[i])
        else:
            new_shelves.append(shelves[box])
    shelves = new_shelves
print(" ".join(map(str, shelves)))
