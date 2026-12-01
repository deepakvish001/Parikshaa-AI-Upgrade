import sys

# Bug: it takes the middle w digits of the square as a plain string, without first padding the
# square with zeros to 2w digits. When the square is short (like 540 * 540 = 291600 for w = 4)
# the "middle" is taken from the wrong place.
data = sys.stdin.buffer.read().split()
w, q = int(data[0]), int(data[1])
out = []
for k in range(q):
    x = int(data[2 + k])
    first = {}
    step = 0
    while x not in first:
        first[x] = step
        sq = str(x * x)
        if len(sq) <= w:
            x = int(sq)
        else:
            mid = (len(sq) - w) // 2
            x = int(sq[mid:mid + w])
        step += 1
    out.append(f"{step} {step - first[x]}")
print("\n".join(out))
