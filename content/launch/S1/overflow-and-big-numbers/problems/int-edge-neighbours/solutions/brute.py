# Writes down the 3 numbers around x on a number line and keeps the 2 outer ones.
import sys

x = int(sys.stdin.read().split()[0])
line = [x + step for step in (-1, 0, 1)]
print(str(line[0]) + " " + str(line[-1]))
