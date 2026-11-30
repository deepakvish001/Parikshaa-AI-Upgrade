import sys

# Plainly correct: play every round, counting the matches one round at a time.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for i in range(t):
    players = int(data[1 + i])
    rounds = 0
    matches = 0
    while players > 1:
        games = players // 2
        bye = players % 2
        matches += games
        players = games + bye
        rounds += 1
    out.append(f"{rounds} {matches}")
print("\n".join(out))
