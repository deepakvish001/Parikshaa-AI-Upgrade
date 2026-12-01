import sys

data = sys.stdin.read().split()
m = int(data[0])
if m <= 60:
    fee = 20
else:
    hours = (m - 60) // 60      # counts only full extra hours, so a started hour is free
    fee = 20 + hours * 10
print(fee)
