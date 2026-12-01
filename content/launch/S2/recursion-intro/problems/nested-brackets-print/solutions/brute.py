import sys

# Brute force: build the line with string repetition, no recursion.
data = sys.stdin.read().split("\n")
t = int(data[0])
out = []
for q in range(t):
    d = int(data[1 + q])
    out.append("(" * d + ")" * d)
sys.stdout.write("\n".join(out) + "\n")
