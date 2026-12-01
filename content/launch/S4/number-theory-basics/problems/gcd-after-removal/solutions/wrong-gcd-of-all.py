import sys
from math import gcd

# Mistake: "taking away a number cannot change the gcd", so the program prints the gcd of ALL
# the numbers for every i. But removing the one number that pulls the gcd down raises it.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(t) for t in data[1:1 + n]]
g = 0
for x in a:
    g = gcd(g, x)
sys.stdout.write(" ".join([str(g)] * n) + "\n" + f"1 {g}\n")
