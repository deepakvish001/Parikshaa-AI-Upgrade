import sys

data = sys.stdin.read().split()
total = int(data[0])
people = int(data[1])
absent = int(data[2])
share = total // absent   # ZeroDivisionError when absent is 0
print(share)
