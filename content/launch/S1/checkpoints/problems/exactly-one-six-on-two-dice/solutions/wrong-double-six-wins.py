import sys


a, b = map(int, sys.stdin.read().split())
first = a == 6  # viz: x
second = b == 6  # viz: y
one_six = first or second  # viz: z
if one_six or a + b == 7:  # viz: w
    print("STAR")
else:
    print("NO")
