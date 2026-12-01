import sys

# Slow: keeps the row as a list and scans every neighbour pair in every round. Correct, but
# n - 1 rounds of up to n steps each, plus a list deletion each round: about n * n / 2 steps.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
total = 0
while len(a) > 1:
    best, bs = 0, a[0] + a[1]
    for i in range(1, len(a) - 1):
        s = a[i] + a[i + 1]
        if s < bs:
            best, bs = i, s
    total += bs
    a[best] = bs
    del a[best + 1]
print(total)
