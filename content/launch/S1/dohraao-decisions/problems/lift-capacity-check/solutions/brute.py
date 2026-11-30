# Looks for a reason to stop the lift, one limit at a time.
# If no limit is broken, the lift may go. This is the NOT of "p > 8 or w > 680".
import sys

data = sys.stdin.read().split()
p, w = int(data[0]), int(data[1])
if p > 8:
    print("OVERLOAD")
elif w > 680:
    print("OVERLOAD")
else:
    print("OK")
