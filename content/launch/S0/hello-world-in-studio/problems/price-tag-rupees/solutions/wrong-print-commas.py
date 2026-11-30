import sys

data = sys.stdin.read().split()
item = data[0]
p = int(data[1])
print(item + ":", "Rs.", p, "/-")   # print puts a space between items, so "45 /-" gets a space
