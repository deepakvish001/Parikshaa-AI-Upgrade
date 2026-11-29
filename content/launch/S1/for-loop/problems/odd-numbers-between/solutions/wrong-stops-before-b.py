import sys

data = sys.stdin.read().split()
a, b = int(data[0]), int(data[1])
start = a if a % 2 == 1 else a + 1
parts = []
for i in range(start, b, 2):                    # like i < b: an odd b is left out
    parts.append(str(i))
print(" ".join(parts))
