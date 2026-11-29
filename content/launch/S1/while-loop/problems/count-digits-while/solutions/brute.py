# A different way: write the number as text and count its characters.
# str(0) is "0", so 0 gets 1 digit with no special case.
import sys

data = sys.stdin.read().split()
n = int(data[0])
print(len(str(n)))
