import sys

# Mistake: for odd n it writes the pairs +k, -k and fills the last place with 0, which balances
# the sum but breaks the rule that no entry is 0.
data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for tc in range(1, t + 1):
    n = int(data[tc])
    if n == 1:
        out.append("-1")
        continue
    vals = []
    for k in range(1, n // 2 + 1):
        vals += [k, -k]
    if n % 2 == 1:
        vals.append(0)
    out.append(" ".join(map(str, vals)))
sys.stdout.write("\n".join(out) + "\n")
