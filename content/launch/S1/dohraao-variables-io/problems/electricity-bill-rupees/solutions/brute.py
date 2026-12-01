# Builds the text by hand from the digits of the total paise: put a dot before the last 2 digits,
# after filling the number with zeros on the left to at least 3 digits.
import sys

data = sys.stdin.read().split()
p, c, q = int(data[0]), int(data[1]), int(data[2])
t = (c - p) * q
s = str(t).rjust(3, "0")
print(s[:-2] + "." + s[-2:])
