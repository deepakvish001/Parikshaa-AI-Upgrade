# Rides the train one station at a time from the smaller station number to the larger one,
# and counts the zone boundaries it passes: there is a boundary just after every station that is
# a multiple of k. No zone formula is used, so it checks the formula. Slow for far trips.
import sys

n, k, s, e = (int(v) for v in sys.stdin.read().split()[:4])
lo, hi = min(s, e), max(s, e)
boundaries = 0
for x in range(lo, hi):
    if x % k == 0:
        boundaries += 1
print(0 if s == e else 10 + 15 * boundaries)
