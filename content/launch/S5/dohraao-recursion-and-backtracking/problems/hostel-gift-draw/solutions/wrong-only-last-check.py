import sys
from itertools import permutations


# Wrong: checks the rules for friends 1..n-1 but forgets the last friend
# (range(1, n) stops before n), so ways where friend n gives to themselves
# or to their roommate are printed too.
data = sys.stdin.read().split()
n = int(data[0])
room = [0] + [int(x) for x in data[1:1 + n]]
ways = []
for perm in permutations(range(1, n + 1)):
    if all(perm[i - 1] != i and perm[i - 1] != room[i] for i in range(1, n)):
        ways.append(" ".join(map(str, perm)))
print("\n".join([str(len(ways))] + ways))
