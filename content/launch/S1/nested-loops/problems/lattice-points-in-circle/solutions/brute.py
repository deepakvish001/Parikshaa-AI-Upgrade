# The plain way, in Python: 2 loops over every point of the square from -r to r, and a test for each.
# Slow for big r (about 1.6 * 10^7 tests at r = 2000), so it is only run on the small tests.
import sys

r = int(sys.stdin.read().split()[0])
count = 0
for x in range(-r, r + 1):
    for y in range(-r, r + 1):
        if x * x + y * y <= r * r:
            count += 1
print(count)
