import sys


data = sys.stdin.read().split()
t = int(data[0])   # the number of toffees is already read
s = int(data[1])   # the number of students is already read  # viz: read

each = t // s  # viz: each
left = t - each * s  # viz: left
print("Each:", each)
print("Left:", left)  # viz: show
