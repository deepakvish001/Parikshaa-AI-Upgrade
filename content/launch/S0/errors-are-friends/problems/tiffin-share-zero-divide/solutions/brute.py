# Rewrite from scratch, the slow and literal way: hand out the bill one rupee per person per round.
import sys

data = sys.stdin.read().split()
total, people = int(data[0]), int(data[1])
share = 0
left = total
while left >= people:
    left -= people
    share += 1
print(share)
