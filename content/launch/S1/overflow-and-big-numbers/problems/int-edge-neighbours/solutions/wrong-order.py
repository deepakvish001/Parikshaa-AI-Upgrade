import sys

x = int(sys.stdin.read().split()[0])
print(f"{x + 1} {x - 1}")   # the right neighbour first: the order is reversed
