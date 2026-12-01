# Lets the people walk in one at a time: person k shakes hands with the k - 1 people
# already in the hall, then stays. Adding those up counts every handshake once.
import sys

data = sys.stdin.read().split()
n = int(data[0])
total = 0
for k in range(1, n + 1):
    total += k - 1
print(total)
