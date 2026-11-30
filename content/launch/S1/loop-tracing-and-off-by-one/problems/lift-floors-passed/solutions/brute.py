# A more literal way: walk past every floor of the tower, -5 to 200 (or 200 to -5 when going down),
# and keep only the floors that lie between a and b.
import sys

data = sys.stdin.read().split()
a, b = int(data[0]), int(data[1])
words = ""
if a <= b:
    f = -5
    while f <= 200:
        if a <= f and f <= b:
            words = words + str(f) + " "
        f = f + 1
else:
    f = 200
    while f >= -5:
        if b <= f and f <= a:
            words = words + str(f) + " "
        f = f - 1
print(words.strip())
