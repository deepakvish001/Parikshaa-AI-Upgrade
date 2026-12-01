import sys

# Plainly correct: keep every number shown in a list, in order. After each step, search the list.
# The first time the new number is already there, the steps so far are the answer, and its
# position in the list tells where the loop starts.
data = sys.stdin.read().split()
w, q = int(data[0]), int(data[1])
digits = 2 * w
out = []
for k in range(q):
    x = int(data[2 + k])
    shown = []
    while x not in shown:
        shown.append(x)
        sq = str(x * x).zfill(digits)                # the square with exactly 2w digits
        x = int(sq[w // 2: w // 2 + w])              # its middle w digits
    out.append(f"{len(shown)} {len(shown) - shown.index(x)}")
print("\n".join(out))
