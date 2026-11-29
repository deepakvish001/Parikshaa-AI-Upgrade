import sys

data = sys.stdin.read().split()
roll = int(data[0])     # the roll number is already read
name = data[1]          # the name is already read
marks = int(data[2])    # the marks are already read

# yahan likho: print the header line and the row, with | and one space on each side of every value
