import sys

# Plainly correct for small counts, straight from the rules, no formula trusted.
# Suppose the class ends with F stars each after k days, and child i was skipped d_i times.
# Child i got k - d_i stars, so d_i = a_i + k - F. A plan exists exactly when every d_i is
# at least 0 and the d_i add up to k (1 child is skipped per day).
# Try every pair (k, F) with k = 0, 1, 2, ... and F from max(a) to max(a) + k, and print
# the first pair that works: that is the smallest number of days.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
top = max(a)
k = 0
while True:
    found = None
    for F in range(top, top + k + 1):
        d = [x + k - F for x in a]
        if min(d) >= 0 and sum(d) == k:
            found = F
            break
    if found is not None:
        print(k, found)
        break
    k += 1
