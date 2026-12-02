import sys

# Mistake: for n = 1 it prints 0, the only number that "adds up to 0" by itself, forgetting
# that an entry of 0 is not allowed. The answer for n = 1 is -1.
data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for tc in range(1, t + 1):
    n = int(data[tc])
    if n == 1:
        out.append("0")
        continue
    vals = [1, 2, -3] if n % 2 == 1 else []
    k = 4 if n % 2 == 1 else 1
    while len(vals) < n:
        vals += [k, -k]
        k += 1
    out.append(" ".join(map(str, vals)))
sys.stdout.write("\n".join(out) + "\n")
