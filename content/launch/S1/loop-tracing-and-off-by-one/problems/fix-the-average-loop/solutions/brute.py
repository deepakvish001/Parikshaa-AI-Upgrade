# Works with whole numbers only, the way you round on paper. The average with 2 decimals is
# total / n rounded to the nearest 0.01. In paise-like units that is total * 100 / n, rounded:
# (2 * total * 100 + n) // (2 * n) rounds half up. The tests never have an exact half.
import sys

data = sys.stdin.read().split()
n = int(data[0])
marks = []
pos = 1
while pos <= n:
    marks.append(int(data[pos]))
    pos = pos + 1
total = 0
for m in marks:
    total = total + m
hundredths = (2 * total * 100 + n) // (2 * n)
whole = hundredths // 100
part = hundredths % 100
print(str(whole) + "." + str(part).rjust(2, "0"))
