import sys

# Mistake: plain Kadane that replaces the best only on a strictly larger total. It reports the
# length of the first block that reaches the best total, not the longest one.
data = sys.stdin.buffer.read().split()
n = int(data[0])
p = [int(x) for x in data[1:1 + n]]
cur, cur_len = p[0], 1
best, best_len = p[0], 1
for x in p[1:]:
    if cur >= 0:
        cur, cur_len = cur + x, cur_len + 1
    else:
        cur, cur_len = x, 1
    if cur > best:
        best, best_len = cur, cur_len
print(best, best_len)
