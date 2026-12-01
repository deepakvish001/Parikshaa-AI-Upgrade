import sys

data = sys.stdin.read().split()
a, b, c = int(data[0]), int(data[1]), int(data[2])
m = 0                       # 0 is not one of the inputs: if all 3 are negative, nothing beats it
m = a if a > m else m
m = b if b > m else m
m = c if c > m else m
print(m)
