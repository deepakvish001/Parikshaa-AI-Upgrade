import sys

# Plainly correct: for every target, add the days up from day 1 and stop at the first day
# where the total reaches it. O(n * q), fine for small tests.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [int(t) for t in data[2:2 + n]]
lines = []
for j in range(q):
    t = int(data[2 + n + j])
    total = 0
    answer = "NEVER"
    for day in range(1, n + 1):
        total += a[day - 1]
        if total >= t:
            answer = str(day)
            break
    lines.append(answer)
print("\n".join(lines))
