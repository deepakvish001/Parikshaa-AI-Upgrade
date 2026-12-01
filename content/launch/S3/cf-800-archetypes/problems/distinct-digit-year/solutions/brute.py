import sys

# Plainly correct: list every year from 1 to 99999 whose digits are all different, then
# for each y take the largest listed year below y and the smallest listed year above y.
good = [v for v in range(1, 100000) if len(set(str(v))) == len(str(v))]
data = sys.stdin.read().split()
t = int(data[0])
lines = []
for k in range(1, t + 1):
    y = int(data[k])
    below = [v for v in good if v < y]
    above = [v for v in good if v > y]
    lines.append(f"{max(below) if below else -1} {min(above)}")
print("\n".join(lines))
