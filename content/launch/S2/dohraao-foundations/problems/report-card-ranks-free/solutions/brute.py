import sys

# Brute force: for every student, count the students with strictly more marks.
data = sys.stdin.read().split()
n = int(data[0])
marks = [int(x) for x in data[1:1 + n]]
ranks = []
for k in range(n):
    above = 0
    for j in range(n):
        if marks[j] > marks[k]:
            above += 1
    ranks.append(1 + above)
print(" ".join(map(str, ranks)))
