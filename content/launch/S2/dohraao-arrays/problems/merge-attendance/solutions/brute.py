import sys

# Brute force: again and again, look at every roll number in both lists and pick the smallest one that is
# bigger than the last one printed. Stop when there is none.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
both = [int(x) for x in data[2:2 + n + m]]
result = []
last = 0
while True:
    best = None
    for x in both:
        if x > last and (best is None or x < best):
            best = x
    if best is None:
        break
    result.append(best)
    last = best
print(" ".join(map(str, result)))
