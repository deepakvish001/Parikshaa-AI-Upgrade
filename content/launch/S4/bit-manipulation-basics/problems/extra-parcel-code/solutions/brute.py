import sys
from collections import Counter

# Plainly correct: count how many times each code appears in the evening list, take away the
# morning counts, and print the code whose count is left at 1.
data = sys.stdin.read().split()
n = int(data[0])
a = data[1:1 + n]
b = data[1 + n:2 + 2 * n]
left = Counter(b)
left.subtract(Counter(a))
print(next(code for code, c in left.items() if c == 1))
