# Puts both numbers in a list, sorts it from small to big, and prints the last one.
import sys

data = sys.stdin.read().split()
values = sorted([int(data[0]), int(data[1])])
print(values[-1])
