# A slow and literal way: make 1000 steps no matter what, with the digits taken from the text of the
# number, and remember the first step at which the number is 1 or 4. Every answer is far below 1000.
import sys

n = int(sys.stdin.read().split()[0])
found = -1
word = ""
if n == 1 or n == 4:
    found = 0
    word = "HAPPY" if n == 1 else "SAD"
for step in range(1, 1001):
    n = sum(int(c) ** 2 for c in str(n))
    if found == -1 and (n == 1 or n == 4):
        found = step
        word = "HAPPY" if n == 1 else "SAD"
print(word, found)
