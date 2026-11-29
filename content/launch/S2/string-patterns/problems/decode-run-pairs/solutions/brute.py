import re
import sys

# Simple and correct: cut the code into (letter, number) pairs with a regular expression,
# add the numbers up one by one, and return the letter of the first pair whose running
# total reaches k. Python integers never overflow.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    s, k = data[1 + 2 * q], int(data[2 + 2 * q])
    total = 0
    for ch, num in re.findall(r"([a-z])([0-9]+)", s):
        total += int(num)
        if total >= k:
            out.append(ch)
            break
print("\n".join(out))
