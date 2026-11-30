import sys

# Plainly correct: take the meetings in order of start (equal starts in input order) and,
# for each, try rooms 1, 2, 3, ... until one is free at its start (its last meeting ends at
# or before the start). O(n^2), fine for the small tests.
data = sys.stdin.read().split()
n = int(data[0])
S = [int(data[1 + 2 * i]) for i in range(n)]
E = [int(data[2 + 2 * i]) for i in range(n)]
ends = []
room = [0] * n
for i in sorted(range(n), key=lambda j: (S[j], j)):
    r = 0
    while r < len(ends) and ends[r] > S[i]:
        r += 1
    if r == len(ends):
        ends.append(0)
    ends[r] = E[i]
    room[i] = r + 1
print(len(ends))
print(" ".join(map(str, room)))
