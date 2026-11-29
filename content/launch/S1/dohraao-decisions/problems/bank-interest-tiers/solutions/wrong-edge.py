import sys

data = sys.stdin.read().split()
p = int(data[0])
# > instead of >=: exactly 1 lakh and exactly 10 lakh fall into the band below
if p > 1000000:
    rate = 5
elif p > 100000:
    rate = 4
else:
    rate = 3
print(p * rate // 100)
