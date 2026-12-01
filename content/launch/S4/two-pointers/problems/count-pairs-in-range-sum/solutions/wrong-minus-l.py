import sys

# Bug: subtracts count(<= L) instead of count(<= L - 1), so every pair whose sum is exactly L is
# thrown away together with the pairs below L.


def count_upto(a, x):
    l, r = 0, len(a) - 1
    cnt = 0
    while l < r:
        if a[l] + a[r] <= x:
            cnt += r - l
            l += 1
        else:
            r -= 1
    return cnt


data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, L, R = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    a = sorted(map(int, data[pos:pos + n]))
    pos += n
    out.append(count_upto(a, R) - count_upto(a, L))
sys.stdout.write("\n".join(map(str, out)) + "\n")
