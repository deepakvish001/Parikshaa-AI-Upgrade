import sys

# Brute force: find the highest marks in one pass, then walk again and print the first student who has them.
data = sys.stdin.read().split()
n = int(data[0])
names = data[1::2][:n]
marks = [int(x) for x in data[2::2][:n]]
top = max(marks)
for k in range(n):
    if marks[k] == top:
        print(names[k], marks[k])
        break
