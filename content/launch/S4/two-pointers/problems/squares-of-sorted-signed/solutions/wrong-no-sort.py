import sys

# Mistake: squares every change but keeps the input order. The input is sorted, but the squares
# are not: -7 comes first and its square 49 is the largest.
data = sys.stdin.buffer.read().split()
n = int(data[0])
print(" ".join(str(int(x) * int(x)) for x in data[1:1 + n]))
