# Puts both numbers in a list, sorts it, and prints it: the first is the smaller one.
import sys

data = sys.stdin.read().split()
pair = sorted([int(data[0]), int(data[1])])
print(pair[0], pair[1])
