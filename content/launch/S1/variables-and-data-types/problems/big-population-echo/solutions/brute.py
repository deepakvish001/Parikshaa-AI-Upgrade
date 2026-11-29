# The literal way: never make a number at all; copy the digits as text.
import sys

digits = sys.stdin.read().split()[0]
out = "Population: "
for ch in digits:
    out = out + ch
print(out)
