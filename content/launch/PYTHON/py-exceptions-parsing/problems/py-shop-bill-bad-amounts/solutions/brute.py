import re
import sys

rows = sys.stdin.read().split("\n")
total = 0
bad = 0
for i in range(int(rows[0])):
    text = rows[i + 1]
    if re.fullmatch(r"[+-]?[0-9]+(_[0-9]+)*", text):
        number = int(text)
        total += number
        print(number)
    else:
        bad += 1
        print("bad")
print("total", total, "bad", bad)
