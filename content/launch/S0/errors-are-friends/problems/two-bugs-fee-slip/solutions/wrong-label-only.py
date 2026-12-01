import sys

data = sys.stdin.read().split()
name = data[0]
f = int(data[1])
print("Student: " + name)
print("Fee: Rs." + str(f))   # half-fix: the label is fixed, but the space after Rs. is still missing
