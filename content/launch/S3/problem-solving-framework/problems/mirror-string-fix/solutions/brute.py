import sys
import string

# Plainly correct: the pairs (i, n - 1 - i) do not affect each other, so solve each on its own.
# For every pair try all 26 letters for both places, and keep the letter with the fewest changes,
# then the smallest letter. The middle letter of an odd string also tries all 26 letters.
data = sys.stdin.read().split()
n = int(data[0])
s = list(data[1])
t = s[:]
total = 0
for i in range((n + 1) // 2):
    j = n - 1 - i
    best = None
    for c in string.ascii_lowercase:
        cost = (c != s[i]) + (c != s[j]) if i != j else (c != s[i])
        if best is None or (cost, c) < best:
            best = (cost, c)
    total += best[0]
    t[i] = t[j] = best[1]
print(total)
print("".join(t))
