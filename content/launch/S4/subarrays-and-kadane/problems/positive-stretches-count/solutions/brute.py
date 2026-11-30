import sys

# Plainly correct: for every first day lo and last day hi, add the days lo..hi again from
# scratch and count the stretch when its total is strictly positive.
data = sys.stdin.read().split()
n = int(data[0])
r = [int(x) for x in data[1:1 + n]]
count = 0
for lo in range(n):
    for hi in range(lo, n):
        if sum(r[lo:hi + 1]) > 0:
            count += 1
print(count)
