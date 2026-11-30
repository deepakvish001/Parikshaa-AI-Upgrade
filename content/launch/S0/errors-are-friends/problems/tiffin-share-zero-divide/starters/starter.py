import sys

data = sys.stdin.read().split()
total = int(data[0])    # the tiffin bill is already read
people = int(data[1])   # the number of people who ate is already read
absent = int(data[2])   # the number of people who went home is already read

# this runs, but gives a Runtime Error: find and fix the bug
share = total // absent
print(share)
