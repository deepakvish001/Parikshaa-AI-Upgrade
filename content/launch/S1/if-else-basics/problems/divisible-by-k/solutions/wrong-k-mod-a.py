import sys

data = sys.stdin.read().split()
a, k = int(data[0]), int(data[1])
if k % a == 0:        # the two numbers are swapped: this asks "does a divide k?"
    print("YES")
else:
    print("NO")
