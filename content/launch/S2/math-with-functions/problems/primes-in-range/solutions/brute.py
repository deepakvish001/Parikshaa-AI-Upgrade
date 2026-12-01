import sys

# Brute force: a number k >= 2 is prime when no d from 2 to k - 1 divides it.
data = sys.stdin.read().split()
l, r = int(data[0]), int(data[1])
count = 0
for k in range(l, r + 1):
    if k < 2:
        continue
    prime = True
    for d in range(2, k):
        if k % d == 0:
            prime = False
            break
    if prime:
        count += 1
print(count)
