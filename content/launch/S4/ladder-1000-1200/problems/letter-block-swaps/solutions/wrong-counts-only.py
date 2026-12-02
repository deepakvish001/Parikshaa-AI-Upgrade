import sys

# Mistake: compares only the sorted counts, and forgets that a repaint can only swap 2 letters
# that are already on the board. "aab" can never become "ccd": no c or d tile exists to start with.
data = sys.stdin.buffer.read().split()
q = int(data[0])
out = []
for case in range(q):
    s, t = data[1 + 2 * case], data[2 + 2 * case]
    cs, ct = {}, {}
    for ch in s:
        cs[ch] = cs.get(ch, 0) + 1
    for ch in t:
        ct[ch] = ct.get(ch, 0) + 1
    out.append("YES" if sorted(cs.values()) == sorted(ct.values()) else "NO")
print("\n".join(out))
