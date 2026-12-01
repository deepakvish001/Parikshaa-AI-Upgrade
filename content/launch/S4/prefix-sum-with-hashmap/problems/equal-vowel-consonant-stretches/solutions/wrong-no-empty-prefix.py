import sys

# Mistake: starts with an empty map instead of {0: 1}. A smooth chunk that starts at the
# first letter (a prefix with balance 0) has no earlier equal balance, so it is never counted.
data = sys.stdin.read().split()
n = int(data[0])
s = data[1]
count = {}
bal = 0
total = 0
for ch in s[:n]:
    bal += 1 if ch in "aeiou" else -1
    c = count.get(bal, 0)
    total += c
    count[bal] = c + 1
print(total)
