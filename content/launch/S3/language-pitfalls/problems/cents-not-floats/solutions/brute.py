import sys
from fractions import Fraction

# Plain and slow: exact fractions, and every question looks at the entries again.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
amounts = [Fraction(data[2 + i]) for i in range(n)]
p = 2 + n
res = []
for _ in range(q):
    if data[p] == "1":
        l, r = int(data[p + 1]), int(data[p + 2])
        p += 3
        total = sum(amounts[l - 1:r], Fraction(0))
        paise = int(total * 100)
        sign = "-" if paise < 0 else ""
        res.append("%s%d.%02d" % (sign, abs(paise) // 100, abs(paise) % 100))
    else:
        x = Fraction(data[p + 1])
        p += 2
        bal = Fraction(0)
        cnt = 0
        for a in amounts:
            bal += a
            if bal == x:
                cnt += 1
        res.append(str(cnt))
print("\n".join(res))
