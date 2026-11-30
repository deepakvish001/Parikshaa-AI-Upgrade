import sys

data = sys.stdin.read().split()
m, e = int(data[0]), int(data[1])
print(abs(e) - abs(m), min(m, e))     # takes abs of each reading first, so -3 to 12 gives 9, not 15
