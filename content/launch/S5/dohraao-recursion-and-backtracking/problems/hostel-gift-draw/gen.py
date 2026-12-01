# Args: seed n pairs. Prints one test: n friends, with `pairs` random roommate pairs
# (2 * pairs <= n); everyone else has no roommate (0).
import random
import sys

seed, n, pairs = map(int, sys.stdin.readline().split()[:3])
rng = random.Random(seed)
assert 2 * pairs <= n
people = list(range(1, n + 1))
rng.shuffle(people)
room = [0] * (n + 1)
for k in range(pairs):
    a, b = people[2 * k], people[2 * k + 1]
    room[a], room[b] = b, a
print(n)
print(" ".join(map(str, room[1:])))
