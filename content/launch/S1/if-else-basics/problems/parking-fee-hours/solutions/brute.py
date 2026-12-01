# Charges like the guard at the gate: 20 for the first hour, then 10 more for each new hour started.
import sys

data = sys.stdin.read().split()
m = int(data[0])
fee = 20
left = m - 60
while left > 0:
    fee += 10
    left -= 60
print(fee)
