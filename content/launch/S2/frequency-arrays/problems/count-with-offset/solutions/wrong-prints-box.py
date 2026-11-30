import sys

OFFSET = 1000


# Wrong: counts with the offset, but prints the box number b instead of the value
# b - OFFSET. Every printed value is 1000 too big (the reading -35 is printed as 965).
def count_with_offset(a):
    cnt = [0] * (2 * OFFSET + 1)
    for x in a:
        cnt[x + OFFSET] += 1
    return cnt


data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
cnt = count_with_offset(a)
out = []
for b in range(len(cnt)):
    if cnt[b] > 0:
        out.append(str(b) + " " + str(cnt[b]))
print("\n".join(out))
