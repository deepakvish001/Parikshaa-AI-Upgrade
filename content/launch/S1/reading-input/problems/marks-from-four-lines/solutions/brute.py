# The literal way: count the total up one mark at a time, like ticking marks on a sheet.
import sys

lines = sys.stdin.read().split("\n")
name = lines[0].rstrip("\r")
total = 0
for k in range(1, 4):
    for _ in range(int(lines[k])):
        total = total + 1
print(name + ": total " + str(total))
