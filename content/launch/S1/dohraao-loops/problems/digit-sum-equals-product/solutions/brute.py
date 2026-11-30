# Writes each number as text and works on its digit characters, so it never uses % 10 or / 10.
import sys

n = int(sys.stdin.read().split()[0])
count = 0
for x in range(1, n + 1):
    digits = [int(ch) for ch in str(x)]
    product = 1
    for d in digits:
        product = product * d
    if sum(digits) == product:
        count += 1
print(count)
