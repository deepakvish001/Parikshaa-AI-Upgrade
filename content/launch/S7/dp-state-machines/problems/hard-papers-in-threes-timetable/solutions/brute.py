import sys
from itertools import product

n = int(sys.stdin.read())
good = 0
for plan in product("HEF", repeat=n):
    text = "".join(plan)
    if "HH" not in text and text.count("H") % 3 == 0:
        good += 1
print(good % 1000000007)
