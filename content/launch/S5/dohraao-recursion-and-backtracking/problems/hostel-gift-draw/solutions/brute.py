import sys
from itertools import permutations

# Brute force: itertools.permutations gives every order of 1..n in dictionary order;
# keep those where nobody gives to themselves or to their roommate.
data = sys.stdin.read().split()
n = int(data[0])
room = [0] + [int(x) for x in data[1:1 + n]]
ways = []
for perm in permutations(range(1, n + 1)):
    if all(perm[i - 1] != i and perm[i - 1] != room[i] for i in range(1, n + 1)):
        ways.append(" ".join(map(str, perm)))
print("\n".join([str(len(ways))] + ways))
