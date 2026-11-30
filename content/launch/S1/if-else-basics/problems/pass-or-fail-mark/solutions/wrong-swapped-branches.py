import sys

m = int(sys.stdin.read().split()[0])
if m < 33:
    print("PASS")      # the 2 blocks are swapped: low marks get PASS
else:
    print("FAIL")
