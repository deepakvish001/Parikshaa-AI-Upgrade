import sys

data = sys.stdin.read().split()
n = int(data[0])
largest = 0
smallest = 0                    # wrong start: no digit is below 0, so smallest stays 0 for every n
while n > 0:
    d = n % 10
    if d > largest:
        largest = d
    if d < smallest:
        smallest = d
    n = n // 10
print(largest, smallest)
