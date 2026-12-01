import sys

# Mistake: stores the current prefix BEFORE reading its count. The prefix then pairs with
# itself, which is the empty chunk, so every letter adds 1 chunk too many (n extra in total).
data = sys.stdin.read().split()
n = int(data[0])
s = data[1]
count = {0: 1}
bal = 0
total = 0
for ch in s[:n]:
    bal += 1 if ch in "aeiou" else -1
    count[bal] = count.get(bal, 0) + 1
    total += count[bal]
print(total)
