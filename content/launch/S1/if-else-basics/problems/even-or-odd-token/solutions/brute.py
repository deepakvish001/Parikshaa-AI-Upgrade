# Looks at the last digit of the number as text: a number is even when its last digit is 0, 2, 4, 6 or 8.
import sys

text = sys.stdin.read().split()[0]
last = text[-1]
if last in "02468":
    print("EVEN")
else:
    print("ODD")
