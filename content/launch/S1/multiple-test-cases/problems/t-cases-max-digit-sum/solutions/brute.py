# Reads each round line by line, makes the full list of digit sums for the round (adding the digit
# characters of each number's text), and then lets max() pick the largest.
import sys

lines = sys.stdin.read().split("\n")
t = int(lines[0])
for c in range(t):
    words = lines[2 + 2 * c].split()
    sums = []
    for w in words:
        total = 0
        for ch in w:
            total = total + int(ch)
        sums.append(total)
    print(max(sums))
