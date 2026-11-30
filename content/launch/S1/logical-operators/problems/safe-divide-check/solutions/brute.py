# Handle b = 0 first with its own if. Then divide and multiply back: b divides a when the whole-number quotient times b gives a again.
import sys

data = sys.stdin.read().split()
a, b = int(data[0]), int(data[1])
if b == 0:
    print("NO")
else:
    q = a // b
    if q * b == a:
        print("YES")
    else:
        print("NO")
