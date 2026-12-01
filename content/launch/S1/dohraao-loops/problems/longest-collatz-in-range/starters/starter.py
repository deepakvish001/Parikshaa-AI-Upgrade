import sys

data = sys.stdin.read().split()
a = int(data[0])
b = int(data[1])   # a and b are already read

# yahan likho: for every x from a to b (both included), copy v = x and set steps = 0; while v is not 1, halve an even v or turn an odd v into 3 * v + 1, and add 1 to steps; keep the x with the most steps (on a tie keep the smaller x) and print x and its steps
