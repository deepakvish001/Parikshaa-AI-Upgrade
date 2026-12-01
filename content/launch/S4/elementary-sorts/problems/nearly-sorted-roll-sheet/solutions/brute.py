import sys

# Plainly correct: the library sort ignores k and just sorts the sheet.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[2:2 + n]]
print(" ".join(map(str, sorted(a))))
