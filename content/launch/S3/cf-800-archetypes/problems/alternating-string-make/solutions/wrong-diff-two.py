import sys

# Bug: a pattern that fits both samples. It reasons "the extra letters can sit at both
# ends", so it allows |x - y| <= 2. With x = 3, y = 1 it prints YES and the string
# aaba, which has 2 equal neighbours; the right answer is NO.
data = sys.stdin.buffer.read().split()
t = int(data[0])
res = []
for k in range(t):
    x, y = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    if abs(x - y) > 2:
        res.append("NO")
        continue
    big, small = ("a", "b") if x >= y else ("b", "a")
    nb, ns = max(x, y), min(x, y)
    s = big + (small + big) * ns  # uses ns + 1 big letters
    s += big * (nb - ns - 1)  # the extra one, if any, at the end
    if nb == ns:
        s = (big + small) * ns
    res.append("YES")
    res.append(s)
sys.stdout.write("\n".join(res) + "\n")
