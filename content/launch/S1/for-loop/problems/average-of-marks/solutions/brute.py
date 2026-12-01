# Works with whole numbers only, like long division on paper: it finds the average times 100,
# rounded to the nearest whole number, and then puts the point in by hand. No float is used.
import sys

data = sys.stdin.read().split()
n = int(data[0])
total = sum(int(x) for x in data[1:n + 1])
hundredths = (total * 200 + n) // (2 * n)   # round(total * 100 / n); the input never has a tie
print(f"{hundredths // 100}.{hundredths % 100:02d}")
