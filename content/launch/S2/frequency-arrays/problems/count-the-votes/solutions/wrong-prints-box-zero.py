import sys


# Wrong: the counting is right, but the print loop starts at box 0. Box 0 belongs to no
# candidate, so every line starts with an extra 0 and has m + 1 numbers.
def count_votes(votes, m):
    cnt = [0] * (m + 1)
    for v in votes:
        cnt[v] += 1
    return cnt


data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
votes = [int(x) for x in data[2:2 + n]]
cnt = count_votes(votes, m)
print(" ".join(str(cnt[c]) for c in range(0, m + 1)))
