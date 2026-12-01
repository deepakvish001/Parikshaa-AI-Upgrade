import sys

# Mistake: reads "the peak is in the band" as "every price is in the band", so it counts only
# runs of prices inside [L, R]. A stretch like 2 5 (peak 5, in the band 3..6) is missed because
# 2 is below L.
data = sys.stdin.buffer.read().split()
n, L, R = int(data[0]), int(data[1]), int(data[2])
run, count = 0, 0
for i in range(n):
    x = int(data[3 + i])
    run = run + 1 if L <= x <= R else 0
    count += run
print(count)
