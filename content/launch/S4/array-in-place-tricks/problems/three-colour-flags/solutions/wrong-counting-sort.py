import sys

# Mistake: builds the row by counting colours (that part is right), then guesses the swap count as
# the number of places whose colour changed. The statement asks for the swaps of its procedure.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
cnt = [a.count(0), a.count(1), a.count(2)]
row = [0] * cnt[0] + [1] * cnt[1] + [2] * cnt[2]
moved = sum(1 for i in range(n) if a[i] != row[i])
print(" ".join(map(str, row)))
print(moved)
