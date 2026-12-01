import sys

# Plainly correct: try every largest size x = 1, 2, 3, ... and stop at the first one whose splits
# fit in k. A box of s pieces needs ceil(s / x) - 1 splits to get every part down to x or less.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
x = 1
while True:
    need = 0
    for s in a:
        parts = (s + x - 1) // x
        need += parts - 1
    if need <= k:
        print(x)
        break
    x += 1
