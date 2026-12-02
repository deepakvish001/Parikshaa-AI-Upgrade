import sys

# Mistake: thinks a try that stops after p letters reaches only the letters before p, so it adds
# the try from letter p - 1 down. Letter p of every failed try is lost.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, m = int(data[pos]), int(data[pos + 1])
    s = data[pos + 2].decode()
    stop = [0] * (n + 1)
    for x in data[pos + 3:pos + 3 + m]:
        stop[int(x) - 1] += 1
    pos += 3 + m
    total = [0] * 26
    run = 1
    for k in range(n, 0, -1):
        run += stop[k]
        total[ord(s[k - 1]) - 97] += run
    out.append(" ".join(map(str, total)))
print("\n".join(out))
