import re
import sys

# Plainly correct: drop the spaces, cut the line into terms at every + and -, multiply out each
# term, and add the terms with their signs.
lines = sys.stdin.read().split("\n")
t = int(lines[0])
for k in range(1, t + 1):
    s = lines[k].replace(" ", "").rstrip("\r")
    parts = re.split(r"([+-])", s)
    total = 0
    sign = 1
    for p in parts:
        if p == "+":
            sign = 1
        elif p == "-":
            sign = -1
        else:
            v = 1
            for f in p.split("*"):
                v *= int(f)
            total += sign * v
    print(total)
