import sys
from collections import Counter

data = list(map(int, sys.stdin.read().split()))
n = data[0]
seen = Counter(d + g for d in data[2:2 + n] for g in data[2 + n:])
print(*seen.most_common(1)[0])
