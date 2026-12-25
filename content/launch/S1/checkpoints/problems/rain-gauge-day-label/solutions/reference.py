import sys
a, b = map(int, sys.stdin.read().split())
total = a + b  # viz: add
dry = total == 0  # viz: none
light = total <= 10  # viz: ten
good = total <= 50  # viz: fifty
if dry:
    label = "DRY"
elif light:
    label = "LIGHT"
elif good:
    label = "GOOD"
else:
    label = "HEAVY"
print(label)
