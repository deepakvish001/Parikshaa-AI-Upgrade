import sys


data = sys.stdin.read().split()
open_at = int(data[0])   # the opening hour is already read
close_at = int(data[1])   # the closing hour is already read  # viz: read

print("Open: " + str(open_at) + ":00 to " + str(close_at) + ":00")  # viz: times
hours = close_at - open_at + 1  # viz: hours
print("Hours:", hours)  # viz: show
