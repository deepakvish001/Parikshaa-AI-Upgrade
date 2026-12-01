import sys

# Mistake: finds the top count, then takes the span of the FIRST code that has it and stops.
# Another code can have the same count packed into a shorter span.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = data[1:1 + n]
cnt, first, last = {}, {}, {}
for i, x in enumerate(a):
    if x not in first:
        first[x] = i
    last[x] = i
    cnt[x] = cnt.get(x, 0) + 1
top = max(cnt.values())
for x in first:
    if cnt[x] == top:
        print(last[x] - first[x] + 1, first[x] + 1)
        break
