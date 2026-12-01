# Uses the decimal ceil from the math library instead of the (a + b - 1) / b trick.
# n is at most 10^6, so the decimals are exact enough here.
import math
import sys

n = int(sys.stdin.read().split()[0])
benches = math.ceil(n / 3)
rooms = math.ceil(benches / 20)
print(benches)
print(rooms)
