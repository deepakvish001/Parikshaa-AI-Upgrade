import sys


data = sys.stdin.read().split()
h = int(data[0])   # the hours is already read
m = int(data[1])   # the minutes is already read  # viz: read

total = h * 100 + m  # viz: total
print("Rain:", total, "minutes")  # viz: show
