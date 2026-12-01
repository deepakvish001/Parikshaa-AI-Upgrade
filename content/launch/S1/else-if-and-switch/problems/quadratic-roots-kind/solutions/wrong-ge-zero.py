import sys

data = sys.stdin.read().split()
a, b, c = int(data[0]), int(data[1]), int(data[2])
disc = b * b - 4 * a * c
if disc >= 0:          # >= also catches disc == 0, so the ONE rung below is never reached
    print("TWO")
elif disc == 0:
    print("ONE")
else:
    print("NONE")
