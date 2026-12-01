import sys

data = sys.stdin.read().split()
n = int(data[0])
s = data[1][:n]
zeros = s.count("0")
# BUG: this is the fewest swaps of ANY 2 wagons (each 1 in the front part trades with a 0 in the back part),
# but only neighbours may be swapped here, and a far trade costs many neighbour swaps.
print(s[:zeros].count("1"))
