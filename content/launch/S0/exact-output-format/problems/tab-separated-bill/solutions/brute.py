# Builds both lines cell by cell: put a tab character (code 9) between every two cells.
import sys

data = sys.stdin.read().split()
item, qty, price = data[0], int(data[1]), int(data[2])
TAB = chr(9)
lines = []
for cells in [["Item", "Qty", "Price"], [item, str(qty), str(price)]]:
    line = ""
    for i in range(len(cells)):
        if i > 0:
            line += TAB
        line += cells[i]
    lines.append(line)
sys.stdout.write("\n".join(lines) + "\n")
