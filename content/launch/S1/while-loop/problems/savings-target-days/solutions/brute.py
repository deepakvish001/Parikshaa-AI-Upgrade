# Tries each day number k = 0, 1, 2, ... and works out the money on day k from scratch as
# s + k * d, with no running total. The first k that reaches the target is the answer.
import sys

s, d, t = (int(v) for v in sys.stdin.read().split()[:3])
k = 0
while not s + k * d >= t:
    k += 1
print(k)
