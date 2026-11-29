import sys

data = sys.stdin.read().split()
n = int(data[0])
if n > 0:
    print("POSITIVE")
else:                           # forgets that 0 is neither: 0 lands here and prints NEGATIVE
    print("NEGATIVE")
