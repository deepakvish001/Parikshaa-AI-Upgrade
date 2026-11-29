import sys

# Plainly correct: find the top mark first, then the first student who has it.
data = sys.stdin.read().split()
n = int(data[0])
names = [data[1 + 2 * i] for i in range(n)]
marks = [int(data[2 + 2 * i]) for i in range(n)]
top = max(marks)
for i in range(n):
    if marks[i] == top:
        print(names[i])
        break
