import sys

data = sys.stdin.read().split()
n = int(data[0])
# wrong: prints each remainder as soon as it comes out, but n % 2 gives the LAST binary digit first,
# so the digits come out backwards (13 prints 1011, not 1101); and for 0 the loop prints nothing
while n > 0:
    print(n % 2, end="")
    n = n // 2
print()
