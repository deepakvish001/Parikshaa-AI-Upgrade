import re
import sys

# Mistake: the pattern [+-]?(0|[1-9][0-9]*) puts the optional sign in front of the lone 0 too,
# so it accepts "-0" and "+0". Zero must be written as "0" alone.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for tok in data[1:1 + t]:
    ok = re.fullmatch(r"[+-]?(0|[1-9][0-9]*)", tok) is not None and -2**31 <= int(tok) <= 2**31 - 1
    out.append("YES" if ok else "NO")
print("\n".join(out))
