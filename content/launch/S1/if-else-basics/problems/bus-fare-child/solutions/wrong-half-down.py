import sys

data = sys.stdin.read().split()
age, f = int(data[0]), int(data[1])
fare = f
if age < 12:
    fare = f // 2        # rounds the half DOWN, so an odd fare loses 1 rupee
print(fare)
