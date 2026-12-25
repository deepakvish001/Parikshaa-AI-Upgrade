import sys


data = sys.stdin.read().split()
n = int(data[0])
dosa = [int(x) for x in data[2:2 + n]]
paratha = [int(x) for x in data[2 + n:]]
moves, run, longest, last = 0, 0, 0, None
for token in sorted(dosa + paratha):
    counter = token in dosa
    if counter == last:
        run += 1
    else:
        moves += 0 if last is None else 1
        run = 1
    longest = max(longest, run)
    last = counter
print(moves, longest)
