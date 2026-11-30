# A different way: walk over the characters of the number as text and use the library factorial.
import math
import sys

data = sys.stdin.read().split()
n = int(data[0])
total = sum(math.factorial(int(ch)) for ch in str(n))
print("YES" if total == n else "NO")
