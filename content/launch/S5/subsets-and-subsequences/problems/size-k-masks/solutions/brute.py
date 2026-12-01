import sys
from itertools import combinations

# Brute force: pick k positions with itertools, turn each pick into its mask, sort by mask.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
names = data[2:2 + n]
teams = []
for pick in combinations(range(n), k):
    mask = sum(1 << i for i in pick)
    teams.append((mask, " ".join([str(mask)] + [names[i] for i in pick])))
teams.sort()
out = [line for _, line in teams]
out.append(str(len(teams)))
print("\n".join(out))
