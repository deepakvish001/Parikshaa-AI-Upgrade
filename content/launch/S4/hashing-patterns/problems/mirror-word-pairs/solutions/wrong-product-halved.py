import sys

# Bug: counts the words, adds count[w] * count[reverse(w)] over every distinct word and halves the
# total. That is right for w != reverse(w), but a palindrome with f copies gives f * f / 2
# instead of f * (f - 1) / 2.
data = sys.stdin.read().split()
n = int(data[0])
count = {}
for w in data[1:1 + n]:
    count[w] = count.get(w, 0) + 1
total = 0
for w, f in count.items():
    total += f * count.get(w[::-1], 0)
print(total // 2)
