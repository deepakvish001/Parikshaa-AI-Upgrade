import sys

marks = sys.stdin.read().split()[0]
total = 0
scoring = 0
for m in marks:
    if m.isdigit():
        v = int(m)
    elif m.islower():
        v = ord(m) - 96
    elif m == "W":
        v = -5
    else:
        v = 0
    total += v
    if v > 0:
        scoring += 1
print(total, chr(65 + scoring % 26))
