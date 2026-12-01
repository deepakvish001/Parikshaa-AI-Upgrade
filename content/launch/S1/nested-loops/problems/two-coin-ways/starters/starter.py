import sys

data = sys.stdin.read().split()
a = int(data[0])   # the money is already read
x = int(data[1])   # the price of 1 kulfi is already read
y = int(data[2])   # the price of 1 plate of gol gappe is already read

# yahan likho: count the ways with one loop: p kulfis from 0 while p * x <= a; the rest, a - p * x, must be a multiple of y (then q = (a - p * x) / y plates of gol gappe); print the count
