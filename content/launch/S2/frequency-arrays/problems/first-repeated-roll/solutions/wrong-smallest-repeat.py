import sys

MAXV = 1000000


# Wrong: counts every roll first, then walks the boxes from 1 upward and prints the first
# box with count >= 2. That is the SMALLEST repeated roll, not the first one to repeat.
def first_repeated(rolls):
    cnt = [0] * (MAXV + 1)
    for x in rolls:
        cnt[x] += 1
    for v in range(1, MAXV + 1):
        if cnt[v] >= 2:
            return v
    return -1


data = sys.stdin.buffer.read().split()
n = int(data[0])
rolls = [int(x) for x in data[1:1 + n]]
print(first_repeated(rolls))
