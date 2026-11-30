import sys

# Mistake: looks only at the money left after the last day. A big spend in the middle that is
# earned back later is missed, so the wallet goes below 1 on that day.
data = sys.stdin.buffer.read().split()
n = int(data[0])
total = sum(int(x) for x in data[1:1 + n])
print(max(1, 1 - total))
