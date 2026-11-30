import sys

# Brute force: two separate passes, one for the positive margins and one for the negative ones.
data = sys.stdin.read().split()
n = int(data[0])
v = [int(t) for t in data[1:1 + n]]
wins = [str(x) for x in v if x > 0]
losses = [str(x) for x in v if x < 0]
print(" ".join(wins) if wins else "EMPTY")
print(" ".join(losses) if losses else "EMPTY")
