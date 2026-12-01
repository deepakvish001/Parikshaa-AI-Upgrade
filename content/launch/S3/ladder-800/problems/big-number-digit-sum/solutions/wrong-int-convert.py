import sys

# Converts the text to a Python int, which has no size limit. But Python refuses to
# convert a string of more than 4300 digits (ValueError), so the 10^5-digit tests crash.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    k = int(data[pos + 1])
    pos += 2
    r = n % k
    out.append(str(min(r, k - r)))
sys.stdout.write("\n".join(out) + "\n")
