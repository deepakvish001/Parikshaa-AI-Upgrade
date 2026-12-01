# Works without abs and min: the change is "bigger minus smaller", and the smaller one is found
# from the sum and the change, because m + e = low + high and high - low = change.
import sys

data = sys.stdin.read().split()
m, e = int(data[0]), int(data[1])
high = max(m, e)
change = high - (m + e - high)
low = (m + e - change) // 2
print(change, low)
