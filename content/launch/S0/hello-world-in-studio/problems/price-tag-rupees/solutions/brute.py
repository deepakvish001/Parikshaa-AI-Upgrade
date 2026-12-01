# Builds the tag one character at a time, turning the price into digits by hand.
import sys

data = sys.stdin.read().split()
item, p = data[0], int(data[1])
digits = []
n = p
while n > 0:
    digits.append(chr(ord("0") + n % 10))
    n //= 10
digits.reverse()
out = []
for ch in item:
    out.append(ch)
for ch in ": Rs. ":
    out.append(ch)
for ch in digits:
    out.append(ch)
out.append("/")
out.append("-")
sys.stdout.write("".join(out) + "\n")
