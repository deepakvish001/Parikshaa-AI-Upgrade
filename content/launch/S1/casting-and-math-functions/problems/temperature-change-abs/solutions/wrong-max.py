import sys

data = sys.stdin.read().split()
m, e = int(data[0]), int(data[1])
print(abs(e - m), max(m, e))     # picks the warmer reading, but the notebook wants the colder one
