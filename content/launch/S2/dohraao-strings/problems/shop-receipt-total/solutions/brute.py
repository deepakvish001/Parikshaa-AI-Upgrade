import sys

# Brute force: the price as whole paise by dropping the dot, then add it qty times, one unit at a time.
data = sys.stdin.read().split()
n = int(data[0])
total = 0
for i in range(n):
    qty = int(data[2 + 3 * i])
    paise = int(data[3 + 3 * i].replace(".", ""))
    for _ in range(qty):
        total += paise
print(total)
print("%d.%02d" % (total // 100, total % 100))
