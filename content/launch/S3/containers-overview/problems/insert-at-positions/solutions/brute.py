import sys

# Plainly correct: build a brand new list for every arrival from 3 pieces:
# the students before position p, the new student, and the students from position p on.
data = sys.stdin.read().split()
q = int(data[0])
line = []
for i in range(q):
    p = int(data[1 + 2 * i])
    x = int(data[2 + 2 * i])
    before = [line[j] for j in range(p - 1)]
    after = [line[j] for j in range(p - 1, len(line))]
    line = before + [x] + after
print(" ".join(str(x) for x in line))
