import sys

data = sys.stdin.read().split()
a, p = int(data[0]), int(data[1])
if a == 1 or p == 1:          # "or" lets in a student with only one paper
    print("ALLOWED")
else:
    print("NOT ALLOWED")
