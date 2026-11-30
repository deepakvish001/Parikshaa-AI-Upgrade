import sys

data = sys.stdin.read().split()
t = int(data[0])
for i in range(t):
    n, k = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    steps = 0
    while n > 0:
        r = n % k
        steps += r
        n -= r
        if n > 0:
            n //= k               # divides but forgets that the divide button is a press too
    print(steps)
