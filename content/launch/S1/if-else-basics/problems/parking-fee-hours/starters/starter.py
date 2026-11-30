import sys

data = sys.stdin.read().split()
m = int(data[0])   # the minutes the scooter was parked are already read

# yahan likho: if m <= 60 the fee is 20, else 20 + (started extra hours) * 10; print the fee
