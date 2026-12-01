import sys

# Brute force: walk forward one day at a time. Only safe for small k, so it first
# drops full weeks (k % 7) and then walks the remaining days one by one.
NAMES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
data = sys.stdin.read().split()
t = int(data[0])
out = []
for i in range(t):
    d, k = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    day = d
    for _ in range(k % 7):
        day += 1
        if day == 7:
            day = 0
    out.append(NAMES[day])
print("\n".join(out))
