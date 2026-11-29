import sys

# Wrong (too slow): the counting is right, but before every test it clears all 10^6 + 1 boxes.
# With 20000 small tests that is 2 * 10^10 assignments.
MAX_DEPTH = 1000000
cnt = [0] * (MAX_DEPTH + 1)
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    for v in range(MAX_DEPTH + 1):
        cnt[v] = 0
    n, d = int(data[pos]), int(data[pos + 1])
    pos += 2
    ans = 0
    for k in range(n):
        x = int(data[pos + k])
        need = d - x
        if 0 <= need <= MAX_DEPTH:
            ans += cnt[need]
        cnt[x] += 1
    pos += n
    out.append(str(ans))
sys.stdout.write("\n".join(out) + "\n")
