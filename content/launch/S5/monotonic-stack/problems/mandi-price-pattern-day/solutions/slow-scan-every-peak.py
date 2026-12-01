import sys


# Slow: for every day k, scan every earlier day j as the peak, with the lowest price before j
# kept as we go. Correct, but O(n^2) when the answer is late or -1: about 5 * 10^9 steps.
def first_settle_day(a):
    for k in range(len(a)):
        lowest = 10**9
        for j in range(k):
            if lowest < a[k] < a[j]:
                return k + 1
            if a[j] < lowest:
                lowest = a[j]
    return -1


data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    out.append(str(first_settle_day(a)))
print("\n".join(out))
