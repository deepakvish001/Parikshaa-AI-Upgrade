import sys

data = sys.stdin.read().split()
length = int(data[0])   # the plot's length is already read
width = int(data[1])    # the plot's width is already read

# this runs, but gives a Wrong Answer: find and fix the bug
print("DEBUG length=" + str(length) + " width=" + str(width))
print("Plot: " + str(length) + " by " + str(width))
