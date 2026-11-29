# Checks every band on its own, with both ends written out, and no else at all.
# Exactly 1 of the 3 checks is true for any t, so exactly 1 word is printed.
import sys

data = sys.stdin.read().split()
t = int(data[0])
if t < 18:
    print("COLD")
if 18 <= t and t <= 26:
    print("PLEASANT")
if t > 26:
    print("HOT")
