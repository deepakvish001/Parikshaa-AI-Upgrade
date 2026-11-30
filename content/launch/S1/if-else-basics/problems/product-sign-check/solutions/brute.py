# Never multiplies: decides from the signs of a and b, one question at a time.
import sys

data = sys.stdin.read().split()
a, b = int(data[0]), int(data[1])
if a == 0:
    print("ZERO")
else:
    if b == 0:
        print("ZERO")
    else:
        if a > 0:
            if b > 0:
                print("POSITIVE")
            else:
                print("NEGATIVE")
        else:
            if b > 0:
                print("NEGATIVE")
            else:
                print("POSITIVE")
