import sys

# Brute force: for each candidate, walk the whole list of votes and count.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
votes = [int(x) for x in data[2:2 + n]]
answer = []
for c in range(1, m + 1):
    total = 0
    for v in votes:
        if v == c:
            total += 1
    answer.append(str(total))
print(" ".join(answer))
