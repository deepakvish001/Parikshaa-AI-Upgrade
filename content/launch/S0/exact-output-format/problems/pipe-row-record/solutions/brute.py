# Builds each line from its cells: "|", then for every cell a space, the cell, a space and "|".
import sys

data = sys.stdin.read().split()
roll, name, marks = int(data[0]), data[1], int(data[2])
lines = []
for cells in [["Roll", "Name", "Marks"], [str(roll), name, str(marks)]]:
    line = "|"
    for cell in cells:
        line += " "
        line += cell
        line += " "
        line += "|"
    lines.append(line)
sys.stdout.write("\n".join(lines) + "\n")
