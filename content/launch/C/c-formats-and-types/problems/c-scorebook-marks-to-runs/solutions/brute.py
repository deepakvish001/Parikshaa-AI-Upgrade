import sys
s = sys.stdin.readline().strip()
table = {".": 0, "W": -5}
for i, ch in enumerate("0123456789"):
    table[ch] = i
for i, ch in enumerate("abcdefghijklmnopqrstuvwxyz"):
    table[ch] = i + 1
values = [table[ch] for ch in s]
good = len([v for v in values if v > 0])
letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
while good >= 26:
    good -= 26
print(sum(values), letters[good])
