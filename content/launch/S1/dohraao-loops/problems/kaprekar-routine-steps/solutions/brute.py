# A literal way: write n as 4 characters with leading zeros, sort the characters, and read the
# sorted text forwards and backwards as numbers.
import sys

n = int(sys.stdin.read().split()[0])
steps = 0
while n != 6174:
    text = str(n).rjust(4, "0")
    digits = sorted(text)
    small = int("".join(digits))
    big = int("".join(reversed(digits)))
    n = big - small
    steps += 1
print(steps)
