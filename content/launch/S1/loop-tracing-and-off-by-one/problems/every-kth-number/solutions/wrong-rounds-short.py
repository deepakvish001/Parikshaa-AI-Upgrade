import sys

data = sys.stdin.read().split()
n = int(data[0])
k = int(data[1])
# counts the rounds with range(1, n // k): the round number n // k is left out, so the last sapling is lost
out = []
for i in range(1, n // k):
    out.append(str(i * k))
print(" ".join(out))
