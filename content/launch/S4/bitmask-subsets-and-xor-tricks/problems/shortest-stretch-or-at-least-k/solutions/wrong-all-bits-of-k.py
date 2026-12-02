import sys

# Bug: reads "OR at least k" as "the OR has every bit of k", (OR & k) == k. That is stronger:
# 13 = 1101 is at least 11 = 1011 but lacks bit 1 of it, so this finds longer stretches or none.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, k = int(data[pos]), int(data[pos + 1])
    a = [int(x) for x in data[pos + 2:pos + 2 + n]]
    pos += 2 + n
    cnt = [0] * 30
    cur = 0
    l = 0
    best = -1
    for r in range(n):
        x = a[r]
        while x:
            low = x & -x
            cnt[low.bit_length() - 1] += 1
            x ^= low
        cur |= a[r]
        while l < r:
            lost = 0
            x = a[l]
            while x:
                low = x & -x
                if cnt[low.bit_length() - 1] == 1:
                    lost |= low
                x ^= low
            if ((cur ^ lost) & k) != k:
                break
            x = a[l]
            while x:
                low = x & -x
                cnt[low.bit_length() - 1] -= 1
                x ^= low
            cur ^= lost
            l += 1
        if (cur & k) == k and (best == -1 or r - l + 1 < best):
            best = r - l + 1
    out.append(best)
sys.stdout.write("\n".join(map(str, out)) + "\n")
