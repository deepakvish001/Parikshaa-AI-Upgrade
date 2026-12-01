# Throws the starter away and writes the sum again in the most literal way: a while loop that
# counts i = 1, 2, ..., n and adds each one. Python numbers never overflow, so no type to choose.
import sys

data = sys.stdin.read().split()
n = int(data[0])
total = 0
i = 1
while i <= n:
    total = total + i
    i = i + 1
print(total)
