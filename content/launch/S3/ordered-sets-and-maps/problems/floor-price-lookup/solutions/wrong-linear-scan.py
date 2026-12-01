import sys

# Bug (speed): the answer is right, but every budget walks all n prices. With n = q = 4 * 10^4
# that is 1.6 * 10^9 comparisons in Python, far over the time limit. A sorted structure answers
# each budget in O(log n).
data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
a = list(map(int, data[2:2 + n]))
lines = []
for j in range(q):
    b = int(data[2 + n + j])
    best = 0
    for x in a:
        if best < x <= b:
            best = x
    lines.append(str(best) if best else "NONE")
sys.stdout.write("\n".join(lines) + "\n")
