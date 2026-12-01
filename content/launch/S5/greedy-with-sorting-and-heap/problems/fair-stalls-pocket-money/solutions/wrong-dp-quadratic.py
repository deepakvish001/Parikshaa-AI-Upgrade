import sys

# Correct but slow: best[j] = the most money Tara can have after stopping at exactly j of the stalls
# seen so far (or -1 if j stops are impossible). Each stall updates every j: O(n^2), about
# 1.8 * 10^9 steps for 60000 stalls.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, m = int(data[pos]), int(data[pos + 1])
    pos += 2
    a = [int(x) for x in data[pos:pos + n]]
    pos += n
    best = [m] + [-1] * n
    top = 0
    for g in a:
        for j in range(top, -1, -1):
            if best[j] >= 0 and best[j] + g >= 0 and best[j] + g > best[j + 1]:
                best[j + 1] = best[j] + g
        if best[top + 1] >= 0:
            top += 1
    out.append(str(top))
sys.stdout.write("\n".join(out) + "\n")
