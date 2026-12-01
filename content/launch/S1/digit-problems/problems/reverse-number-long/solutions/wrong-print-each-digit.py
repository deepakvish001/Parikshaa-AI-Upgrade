import sys

data = sys.stdin.read().split()
n = int(data[0])
# string-style: print each digit as it comes out, so the zeros at the end of n become zeros at the front
while n > 0:
    print(n % 10, end="")
    n = n // 10
print()
