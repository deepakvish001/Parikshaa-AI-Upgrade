import sys

# Bug: checks only that each letter of s always goes to the same letter of t. It never checks
# that 2 different letters of s go to 2 different letters of t, so "abc" -> "xxy" says YES.
data = sys.stdin.read().split()
q = int(data[0])
out = []
for j in range(q):
    s, t = data[1 + 2 * j], data[2 + 2 * j]
    fwd = {}
    ok = True
    for a, b in zip(s, t):
        if fwd.get(a, b) != b:
            ok = False
            break
        fwd[a] = b
    out.append("YES" if ok else "NO")
sys.stdout.write("\n".join(out) + "\n")
