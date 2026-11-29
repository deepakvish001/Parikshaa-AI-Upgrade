import sys

# Brute force: put each team's players in its own list, add each list with sum(),
# then sort the winning team by runs (stable sort, so the first stays first on a tie).
data = sys.stdin.read().split()
n = int(data[0])
rows = [(data[1 + 3 * k], data[2 + 3 * k], int(data[3 + 3 * k])) for k in range(n)]
team_a = [r for r in rows if r[1] == "A"]
team_b = [r for r in rows if r[1] == "B"]
sa = sum(r[2] for r in team_a)
sb = sum(r[2] for r in team_b)
print(sa, sb)
if sa == sb:
    print("TIE")
else:
    winners = team_a if sa > sb else team_b
    print(sorted(winners, key=lambda r: -r[2])[0][0])
