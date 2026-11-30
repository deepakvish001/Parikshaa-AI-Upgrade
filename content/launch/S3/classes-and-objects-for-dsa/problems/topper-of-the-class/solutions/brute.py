import sys

# Plainly correct, O(n^2): student i is the topper if nobody has more marks
# and nobody before i has the same marks. Fine for the small tests it runs on.
data = sys.stdin.read().split()
n = int(data[0])
names = [data[1 + 2 * i] for i in range(n)]
marks = [int(data[2 + 2 * i]) for i in range(n)]
for i in range(n):
    if all(marks[j] < marks[i] or (marks[j] == marks[i] and j >= i) for j in range(n)):
        print(names[i])
        break
