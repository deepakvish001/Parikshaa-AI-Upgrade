import sys

# Bug: counts pairs of different heights (x, x + k), not pairs of students. When 2 students share a
# height, every pair they are part of is counted once instead of once per student.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
seen = set(int(x) for x in data[2:2 + n])
count = 0
for x in seen:
    if x + k in seen:
        count += 1
print(count)
