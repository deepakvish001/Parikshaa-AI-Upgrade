import sys

data = sys.stdin.read().split()
r = int(data[0])   # the number of rows is already read
c = int(data[1])   # the number of columns is already read

# yahan likho: print r rows of c cells; a cell is * when it is on the border (first or last row, first or last column), else a space
