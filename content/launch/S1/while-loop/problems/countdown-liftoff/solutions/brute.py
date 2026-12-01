# Counts the rounds upward with k = 0, 1, 2, ... and works out the number to say from the round:
# round k says n - k. A different way to think about the same countdown.
import sys

data = sys.stdin.read().split()
n = int(data[0])
k = 0
while k < n:
    print(n - k)
    k = k + 1
print("LIFTOFF")
