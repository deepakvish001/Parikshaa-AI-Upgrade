import sys

# Plainly correct: for every start l, walk the end r to the right, keep vowels minus
# consonants, and count every chunk where it is 0. O(n^2).
data = sys.stdin.read().split()
n = int(data[0])
s = data[1]
total = 0
for l in range(n):
    b = 0
    for r in range(l, n):
        b += 1 if s[r] in "aeiou" else -1
        if b == 0:
            total += 1
print(total)
