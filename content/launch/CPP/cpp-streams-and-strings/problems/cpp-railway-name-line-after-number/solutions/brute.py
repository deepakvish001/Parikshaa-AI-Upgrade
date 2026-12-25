import sys

lines = sys.stdin.read().split("\n")
n = int(lines[0])
empty = 0
pos = 1
for _ in range(n):
    seat = int(lines[pos])
    name = lines[pos + 1]
    pos += 2
    length = 0
    for ch in name:
        length += 1
    if length == 0:
        empty += 1
    print(str(seat) + " [" + name + "] " + str(length))
print("empty " + str(empty))
