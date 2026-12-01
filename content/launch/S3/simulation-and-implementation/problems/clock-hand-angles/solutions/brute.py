import sys
from fractions import Fraction

# Plainly correct: exact fractions of a degree, straight from the statement.
# Minute hand: 6 degrees per minute. Hour hand: 30 degrees per hour on the 12-hour
# dial plus 1/2 degree per minute. A count question tries all 1440 minute marks.
def angle(hh, mm):
    hour = 30 * (hh % 12) + Fraction(mm, 2)
    minute = Fraction(6 * mm)
    d = abs(hour - minute)
    return min(d, 360 - d)


data = sys.stdin.read().split()
q = int(data[0])
lines = []
for i in range(q):
    kind, s = data[1 + 2 * i], data[2 + 2 * i]
    if kind == "T":
        a = angle(int(s[:2]), int(s[3:]))
        lines.append(str(a.numerator) if a.denominator == 1 else f"{a.numerator // 2}.5")
    else:
        want = Fraction(s)
        lines.append(str(sum(1 for h in range(24) for m in range(60) if angle(h, m) == want)))
print("\n".join(lines))
