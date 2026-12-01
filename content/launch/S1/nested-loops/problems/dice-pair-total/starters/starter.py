import sys

data = sys.stdin.read().split()
a = int(data[0])   # the faces of the first die are already read
b = int(data[1])   # the faces of the second die are already read
s = int(data[2])   # the target total is already read

# yahan likho: count the pairs with 2 loops: x from 1 to a (the first die) and, for each x, y from 1 to b (the second die); add 1 when x + y == s; print the count
