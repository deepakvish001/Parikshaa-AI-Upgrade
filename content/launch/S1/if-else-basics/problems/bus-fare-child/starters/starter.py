import sys

data = sys.stdin.read().split()
age, f = int(data[0]), int(data[1])   # the age and the full fare are already read

# yahan likho: start with the full fare; if age is below 12, change it to half the fare rounded up, (f + 1) // 2; then print it
