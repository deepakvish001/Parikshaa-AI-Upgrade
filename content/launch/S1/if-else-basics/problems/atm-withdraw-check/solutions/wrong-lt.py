import sys

data = sys.stdin.read().split()
b, w = int(data[0]), int(data[1])
if w < b:                  # taking out the whole balance must be allowed too
    print(b - w)
else:
    print("INSUFFICIENT")
