import sys

# Plainly correct: let the library sort the marks.
data = sys.stdin.read().split()
n = int(data[0])
marks = [int(x) for x in data[1:1 + n]]
print(" ".join(map(str, sorted(marks))))
