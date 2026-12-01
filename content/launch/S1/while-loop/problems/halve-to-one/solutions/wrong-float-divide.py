import sys

n = int(sys.stdin.read().split()[0])
steps = 0
# / makes a decimal number in Python: 5 / 2 is 2.5, not 2, so the halves never drop
while n > 1:
    n = n / 2
    steps += 1
print(steps)
