import sys

data = sys.stdin.read().split()
a, b = int(data[0]), int(data[1])
# The subtraction way: always take the smaller from the bigger. Right answer, but for 10^18 and 1
# it needs about 10^18 rounds.
while a != b:
    if a > b:
        a = a - b
    else:
        b = b - a
print(a)
