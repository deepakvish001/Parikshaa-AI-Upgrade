import sys

n = int(sys.stdin.read().split()[0])
count = 0
total = 1                          # set once, before the outer loop
for x in range(2, n + 1):
    d = 2
    while d * d <= x:
        if x % d == 0:
            total += d
            if d != x // d:
                total += x // d
        d += 1
    if total == x:                 # total still holds the sums of all earlier numbers
        if count > 0:
            print(" ", end="")
        print(x, end="")
        count += 1
if count == 0:
    print("NONE")
else:
    print()
