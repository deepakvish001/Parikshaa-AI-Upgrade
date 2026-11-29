import sys

# Plainly correct: list the teams in order of first appearance by scanning the input. For each
# team, repeatedly take the highest rating left, the earliest player on a tie. O(n^2).
data = sys.stdin.read().split()
n = int(data[0])
players = [(data[1 + 3 * i], data[2 + 3 * i], int(data[3 + 3 * i])) for i in range(n)]
teams = []
for _, t, _ in players:
    if t not in teams:
        teams.append(t)
lines = []
for t in teams:
    left = [p for p in players if p[1] == t]
    while left:
        best = 0
        for k in range(1, len(left)):
            if left[k][2] > left[best][2]:
                best = k
        lines.append(left.pop(best)[0])
print("\n".join(lines))
