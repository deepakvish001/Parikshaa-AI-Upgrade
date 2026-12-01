import sys

# Bug: treats day 1 as the start (one person), so it prints 2^(k-1).
# On day 0 it prints 0 (int(2 ** -1) rounds 0.5 down) and every other day is half the answer.
data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(int(2 ** (int(data[1 + i]) - 1))) for i in range(t)))
