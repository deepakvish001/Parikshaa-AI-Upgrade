import sys


# Wrong: treats 3.4 as the decimal number 3.4 and adds tenths, so 4 balls + 4 balls
# becomes 0.8 instead of 1.2 (a tenth is not a ball; 6 balls make an over).
data = sys.stdin.buffer.read().split()
k = int(data[0])
tenths = 0
for i in range(k):
    o, b = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    tenths += 10 * o + b
print(f"{tenths // 10}.{tenths % 10}")
