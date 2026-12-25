import re
import sys

rows = sys.stdin.read().split("\n")
names = []
sums = []
bad = []
for number in range(1, int(rows[0]) + 1):
    row = rows[number]
    if row == "":
        continue
    at = row.find("=")
    house = row[:at].strip() if at >= 0 else ""
    points = row[at + 1:].strip()
    if house == "" or not re.fullmatch(r"[+-]?[0-9]+(_[0-9]+)*", points):
        bad.append(str(number))
        continue
    if house not in names:
        names.append(house)
        sums.append(0)
    sums[names.index(house)] += int(points)
for house, total in zip(names, sums):
    print(house, total)
print("bad", " ".join(bad) if bad else "none")
