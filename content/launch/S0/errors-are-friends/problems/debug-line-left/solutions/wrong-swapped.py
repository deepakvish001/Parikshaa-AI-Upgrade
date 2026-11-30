import sys

data = sys.stdin.read().split()
length = int(data[0])
width = int(data[1])
print("Plot: " + str(width) + " by " + str(length))   # retyped the line while deleting the debug print, and swapped the two values
