import sys
from collections import Counter

# Plainly correct: count every candidate's votes in a dictionary and check the leader.
data = sys.stdin.read().split()
n = int(data[0])
votes = Counter(int(x) for x in data[1:1 + n])
leader, best = votes.most_common(1)[0]
print(leader if 2 * best > n else -1)
