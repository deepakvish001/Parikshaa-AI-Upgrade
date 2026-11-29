import sys

data = sys.stdin.read().split()
n = int(data[0])
largest = 0
smallest = 9
if n == 0:
    smallest = 0
# wrong condition: the loop stops while 1 digit is still left, so the first digit is never looked at
while n > 9:
    d = n % 10
    if d > largest:
        largest = d
    if d < smallest:
        smallest = d
    n = n // 10
print(largest, smallest)
