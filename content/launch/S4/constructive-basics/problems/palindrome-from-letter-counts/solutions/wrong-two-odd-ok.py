import sys

# Mistake: thinks 2 odd letters can share the middle ("1 on each side of the centre"), so it
# refuses only when 3 or more counts are odd. With a = 1, b = 1 it prints "a", which drops the b.
data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for k in range(t):
    c = [int(x) for x in data[1 + 26 * k:27 + 26 * k]]
    odd = [i for i in range(26) if c[i] % 2 == 1]
    if len(odd) > 2:
        out.append("-1")
        continue
    left = "".join(chr(97 + i) * (c[i] // 2) for i in range(26))
    mid = chr(97 + odd[0]) if odd else ""
    out.append(left + mid + left[::-1])
sys.stdout.write("\n".join(out) + "\n")
