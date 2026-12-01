import sys

# Guess: "a move can fix every pair of neighbours of different kinds, so the answer is NO
# only when 2 neighbours of the same kind stand in the wrong order". It looks only at
# neighbours, but 2 odd weights with an even weight between them can be in the wrong
# order too, like 3 2 1.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    ok = True
    for i in range(n - 1):
        if a[i] % 2 == a[i + 1] % 2 and a[i] > a[i + 1]:
            ok = False
    out.append("YES" if ok else "NO")
sys.stdout.write("\n".join(out) + "\n")
