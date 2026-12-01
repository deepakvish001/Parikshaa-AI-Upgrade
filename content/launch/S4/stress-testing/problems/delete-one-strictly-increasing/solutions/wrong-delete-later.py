import sys

# Tempting: at the first bad place a[i] >= a[i + 1], "the smaller value broke the line", so it
# always removes the later reading i + 1 and never tries the earlier one. That misses lines where
# a too-large reading is the problem, and when both removals work it prints the larger position.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
bad = -1
for i in range(n - 1):
    if a[i] >= a[i + 1]:
        bad = i
        break
if bad == -1:
    print("YES 1")
else:
    b = a[:bad + 1] + a[bad + 2:]
    if all(b[k] < b[k + 1] for k in range(len(b) - 1)):
        print("YES", bad + 2)
    else:
        print("NO")
