import sys
a, b = map(int, sys.stdin.read().split())
label = "DRY"
for mm in range(1, a + b + 1):
    if mm == 1:
        label = "LIGHT"
    if mm == 11:
        label = "GOOD"
    if mm == 51:
        label = "HEAVY"
print(label)
