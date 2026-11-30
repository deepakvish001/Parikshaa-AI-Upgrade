import sys

# Brute force: for every player after the first, ask "did this score beat the first score?" and keep the yes answers.
data = sys.stdin.read().split()
n = int(data[0])
scores = [int(x) for x in data[1:1 + n]]
winners = [s for s in scores[1:] if s > scores[0]]
print(len(winners))
