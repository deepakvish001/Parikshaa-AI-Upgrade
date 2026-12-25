import sys


data = sys.stdin.read().split()
n = int(data[0])
calls = sorted((token, place < n) for place, token in enumerate(data[2:]))
moves, run, longest, last = 0, 0, 0, None
for _, counter in calls:
    if counter == last:
        run += 1
    else:
        moves += 0 if last is None else 1
        run = 1
    longest = max(longest, run)
    last = counter
print(moves, longest)
