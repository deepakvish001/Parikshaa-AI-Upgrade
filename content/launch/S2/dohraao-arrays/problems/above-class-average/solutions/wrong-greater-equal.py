import sys

# Wrong: uses >=, so a student who is exactly on the average is printed too.
data = sys.stdin.read().split()
n = int(data[0])
names = data[1:1 + 2 * n:2]
marks = [int(x) for x in data[2:2 + 2 * n:2]]
total = sum(marks)
above = [names[i] for i in range(n) if marks[i] * n >= total]
print(" ".join(above) if above else "NONE")
