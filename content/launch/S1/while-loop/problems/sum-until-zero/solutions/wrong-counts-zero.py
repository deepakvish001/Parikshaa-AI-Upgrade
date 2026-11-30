import sys

tokens = iter(sys.stdin.read().split())
total = 0
count = 0
x = 1   # any value that is not 0, just to enter the loop
# reads at the top and adds at once: the closing 0 is added (harmless) and counted (wrong)
while x != 0:
    x = int(next(tokens))
    total += x
    count += 1
print(total, count)
