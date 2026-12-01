# A different, simple idea: write down every number of 1 to 16 digits made only of the two digits
# (2 + 4 + ... + 2^16 = 131070 numbers, more than the largest k), sort them, and pick the k-th.
import sys
from itertools import product

data = sys.stdin.read().split()
d1, d2, t = data[0], data[1], int(data[2])
ks = [int(x) for x in data[3:3 + t]]
allnums = []
for length in range(1, 17):
    for digits in product((d1, d2), repeat=length):
        allnums.append(int("".join(digits)))
allnums.sort()
print("\n".join(str(allnums[k - 1]) for k in ks))
