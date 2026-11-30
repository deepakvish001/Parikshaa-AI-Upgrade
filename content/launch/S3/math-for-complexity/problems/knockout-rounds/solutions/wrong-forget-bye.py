import sys

# Bug: halves the players with n // 2 and forgets the bye player.
# That is floor(log2 n) rounds: 5 players gives 2 rounds instead of 3.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for i in range(t):
    n = int(data[1 + i])
    left = n
    rounds = 0
    while left > 1:
        left //= 2
        rounds += 1
    out.append(f"{rounds} {n - 1}")
print("\n".join(out))
