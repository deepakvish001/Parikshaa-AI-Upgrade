import sys

# Wrong: counts the runs of one colour and prints that as the number of bulbs to remove.
# RRGB has 3 runs but needs only 1 removal.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(1, t + 1):
    s = data[k]
    runs = 0
    kept = []
    for i in range(len(s)):
        if i == 0 or s[i] != s[i - 1]:
            runs += 1
            kept.append(s[i])
    out.append(f"{runs} {''.join(kept)}")
print("\n".join(out))
