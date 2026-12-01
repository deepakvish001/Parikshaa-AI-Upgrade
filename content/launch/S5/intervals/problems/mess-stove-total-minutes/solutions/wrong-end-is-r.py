import sys

# Wrong: on a join it sets end = r instead of max(end, r). A short job that sits inside a long one
# cuts the burn short, so the minutes after it are lost (or a fake gap appears).
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    pos += 1
    jobs = []
    for _ in range(n):
        jobs.append((int(data[pos]), int(data[pos + 1])))
        pos += 2
    jobs.sort()
    start, end = jobs[0]
    total = 0
    burns = 1
    for l, r in jobs[1:]:
        if l <= end:
            end = r
        else:
            total += end - start
            start, end = l, r
            burns += 1
    total += end - start
    out.append(f"{total} {burns}")
print("\n".join(out))
