import sys

# Bug: adds a run of boards without bit b only when a board with bit b ends it. The run that
# reaches the last board is never added, so stretches at the right end are counted as lit.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
total = n * (n + 1) // 2
ans = 0
for b in range(30):
    zero = 0
    run = 0
    for x in a:
        if (x >> b) & 1:
            zero += run * (run + 1) // 2
            run = 0
        else:
            run += 1
    ans += (total - zero) << b
print(ans)
