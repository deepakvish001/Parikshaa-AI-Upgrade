# A literal way: write each x in binary as text and compare the text with its reverse.
import sys

n = int(sys.stdin.read().split()[0])
count = 0
for x in range(1, n + 1):
    b = bin(x)[2:]
    if b == b[::-1]:
        count += 1
print(count)
