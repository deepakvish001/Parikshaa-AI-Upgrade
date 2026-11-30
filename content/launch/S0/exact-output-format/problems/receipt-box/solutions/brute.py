# Builds the box from its parts (corner, 16 dashes, corner) and uses character codes for the tab (9) and the quote (34).
import sys

data = sys.stdin.read().split()
item, p = data[0], int(data[1])
TAB = chr(9)
QUOTE = chr(34)
edge = "+" + "-" * 16 + "+"
title = "| " + "Chai Stall" + " " * 5 + "|"
lines = [edge, title, edge]
lines.append("Item:" + TAB + item)
lines.append("Total:" + TAB + "Rs. " + str(p) + "/-")
lines.append(QUOTE + "Thank you, visit again!" + QUOTE)
sys.stdout.write("\n".join(lines) + "\n")
