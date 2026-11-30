import sys

data = sys.stdin.read().split()
n = int(data[0])
# wrong: prints each remainder as soon as it comes out, but n % 8 gives the LAST octal digit first,
# so the digits come out backwards (100 prints 441, not 144); and for 0 the loop prints nothing
while n > 0:
    print(n % 8, end="")
    n = n // 8
print()
