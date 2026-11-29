import sys

# Wrong: puts every star on the left, so the text is pushed to the right edge instead of the centre.
lines = sys.stdin.read().split("\n")
w, t = map(int, lines[0].split())
out = []
for k in range(1, t + 1):
    line = lines[k]
    out.append("*" * (w - len(line)) + line)
sys.stdout.write("\n".join(out) + "\n")
