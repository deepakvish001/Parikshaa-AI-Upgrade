import sys

data = sys.stdin.read().split()
for name in data[1:1 + int(data[0])]:
    first = name[:1].upper()
    print(first + name[1:] + " (c) | " + name)
