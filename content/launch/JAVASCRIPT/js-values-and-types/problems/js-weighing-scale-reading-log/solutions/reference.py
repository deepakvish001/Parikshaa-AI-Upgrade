import sys

words = sys.stdin.read().split()
items = words[1:1 + int(words[0])]
changes = 0
for i in range(1, len(items)):
    if items[i] != items[i - 1]:
        changes += 1
print(items.count("NaN"), items.count("-0"), changes)
