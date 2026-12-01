import sys

# Mistake: counts the stretches through 0-based day i as i * (n - i), forgetting that the left
# end can be day i itself. Day 0 then gets 0 stretches, and every other day too few.
MOD = 10**9 + 7
data = sys.stdin.buffer.read().split()
n = int(data[0])
total = 0
for i in range(n):
    total = (total + int(data[1 + i]) % MOD * (i * (n - i))) % MOD
print(total)
