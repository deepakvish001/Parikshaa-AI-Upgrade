# Writes each token as text and adds its digits one character at a time.
# It goes through the tokens with a for loop over a fixed range of 19 numbers
# (n to n + 18), keeps the first lucky one and ignores the rest. No break.
import sys

n = int(sys.stdin.read().split()[0])
answer = -1
for m in range(n, n + 19):
    total = 0
    for ch in str(m):
        total += int(ch)
    if total % 10 == 0 and answer == -1:
        answer = m
print(answer)
