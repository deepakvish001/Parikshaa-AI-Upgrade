# A slower, more literal way: after each new value, look again at ALL the values read so far
# and find the smallest from scratch. About n * n / 2 steps, so only for small tests.
import sys

data = sys.stdin.read().split()
n = int(data[0])
for i in range(1, n + 1):
    smallest = int(data[1])
    j = 2
    while j <= i:
        if int(data[j]) < smallest:
            smallest = int(data[j])
        j = j + 1
    print(smallest)
