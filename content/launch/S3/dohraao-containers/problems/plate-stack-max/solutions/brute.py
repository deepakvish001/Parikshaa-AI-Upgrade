import sys

# Plainly correct: keep the plates in a list and, after every command, look at all of them
# with max(). O(q * n), fine for the small tests.
data = sys.stdin.read().split()
q = int(data[0])
pos = 1
plates = []
lines = []
for _ in range(q):
    if data[pos] == "+":
        plates.append(int(data[pos + 1]))
        pos += 2
    else:
        pos += 1
        if plates:
            plates.pop()
    lines.append(str(max(plates)) if plates else "EMPTY")
print("\n".join(lines))
