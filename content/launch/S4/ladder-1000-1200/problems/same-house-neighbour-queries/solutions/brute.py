import sys

# Plainly correct: for every question, walk over the students l..r - 1 and compare each one
# with the next student.
data = sys.stdin.read().split()
s = data[0]
q = int(data[1])
out = []
for k in range(q):
    l, r = int(data[2 + 2 * k]), int(data[3 + 2 * k])
    count = 0
    for i in range(l, r):  # students i and i + 1, 1-based
        if s[i - 1] == s[i]:
            count += 1
    out.append(count)
print("\n".join(map(str, out)))
