# Keeps the 3 labels and the 3 values in two lists, then builds each line one character at a time.
import sys

data = sys.stdin.read().split()
name, roll, room = data[0], int(data[1]), int(data[2])
labels = ["Name", "Roll", "Room"]
values = [name, str(roll), str(room)]
for i in range(3):
    line = []
    for ch in labels[i]:
        line.append(ch)
    line.append(":")
    line.append(" ")
    for ch in values[i]:
        line.append(ch)
    sys.stdout.write("".join(line) + "\n")
