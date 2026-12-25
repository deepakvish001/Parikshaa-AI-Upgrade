# Wrong (too slow): makes every seating with itertools and checks each finished row.
from itertools import permutations

n, d = map(int, input().split())
h = list(map(int, input().split()))
count = 0
for row in permutations(h):
    bad = [1 for a, b in zip(row, row[1:]) if abs(a - b) > d]
    if not bad:
        count += 1
print(count)
