# Does the recharges one by one, like the travel desk clerk would: start from the balance
# and add r once for each of the k recharges.
import sys

data = sys.stdin.read().split()
b, k, r = int(data[0]), int(data[1]), int(data[2])
balance = b
for _ in range(k):
    balance += r
print(balance)
