import sys

data = sys.stdin.read().split()
age, d, h = int(data[0]), int(data[1]), int(data[2])   # age, day and show hour are already read

# yahan likho: use an else-if ladder for the price (child, senior, weekend, weekday), then take 30 off for a late show; print the price
