import sys

data = sys.stdin.read().split()
r1, r2, r3, r4 = int(data[0]), int(data[1]), int(data[2]), int(data[3])
# print puts a space between its items, so this gives "34 , 101 , 0 , 57"
print(r1, ",", r2, ",", r3, ",", r4)
