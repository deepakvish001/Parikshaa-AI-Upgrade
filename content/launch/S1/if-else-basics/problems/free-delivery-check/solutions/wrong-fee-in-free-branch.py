import sys

x = int(sys.stdin.read().split()[0])
if x >= 499:
    print("FREE")
    print(x + 40)      # the fee is added in the wrong block
else:
    print("FEE 40")
    print(x)
