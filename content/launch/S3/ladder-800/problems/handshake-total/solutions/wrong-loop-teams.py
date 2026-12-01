import sys

# WRONG (too slow): counts the matches team by team. Team i plays every team after it,
# except the block teams when team i is itself a block team. O(n) per league:
# 10^9 steps for one league with n = 10^9.
data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for tc in range(t):
    n, m = int(data[1 + 2 * tc]), int(data[2 + 2 * tc])
    matches = 0
    for i in range(n):
        later = n - 1 - i
        if i < m:
            later -= m - 1 - i
        matches += later
    out.append(str(matches))
sys.stdout.write("\n".join(out) + "\n")
