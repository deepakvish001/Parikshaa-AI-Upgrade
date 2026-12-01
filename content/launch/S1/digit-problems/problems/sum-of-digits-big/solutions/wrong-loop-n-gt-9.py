import sys

data = sys.stdin.read().split()
n = int(data[0])
total = 0
# wrong condition: the loop stops while 1 digit is still left, so the first digit is never added
while n > 9:
    total = total + n % 10
    n = n // 10
print(total)
