import sys

data = sys.stdin.read().split()
hh, mm, d = int(data[0]), int(data[1]), int(data[2])   # the IST hour, the IST minute and the offset in minutes are already read

# yahan likho: find the new clock time, wrap it round the day, and print it as hh:mm with 2 digits each
