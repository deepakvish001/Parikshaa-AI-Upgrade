import sys

# Plainly correct: for every start s from 1 to n - k + 1, add the k readings again from scratch
# and check total >= T * k (the same as average >= T, with no division).
data = sys.stdin.read().split()
n, k, t = int(data[0]), int(data[1]), int(data[2])
r = [int(x) for x in data[3:3 + n]]
heavy = 0
for s in range(1, n - k + 2):
    if sum(r[s - 1:s - 1 + k]) >= t * k:
        heavy += 1
print(heavy)
