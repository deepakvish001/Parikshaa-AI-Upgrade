import sys

data = sys.stdin.read().split()
L, D = int(data[0]), int(data[1])
if L >= D:            # a level exactly at the mark is SAFE, not ALERT
    print("ALERT")
    print(L - D)
else:
    print("SAFE")
    print(D - L)
