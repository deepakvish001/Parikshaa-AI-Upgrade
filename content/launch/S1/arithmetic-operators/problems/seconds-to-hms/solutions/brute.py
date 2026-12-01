# Counts the way a person would: take away 1 hour (3600 seconds) at a time, then 1 minute (60 seconds) at a time.
import sys

s = int(sys.stdin.read().split()[0])
h = 0
while s >= 3600:
    s -= 3600
    h += 1
m = 0
while s >= 60:
    s -= 60
    m += 1
print(h, m, s)
