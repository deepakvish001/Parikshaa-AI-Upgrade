import sys

# Plainly correct, O(n^2): a score is the second best exactly when exactly 1 different score is
# higher than it. Check every player against every other player.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(v) for v in data[1:1 + n]]
answer = None
for x in a:
    higher = set(y for y in a if y > x)
    if len(higher) == 1:
        answer = x
if answer is None:
    print("NONE")
else:
    print(answer, sum(1 for y in a if y == answer))
