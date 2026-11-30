import sys

# Bug: loops while n > 0, so it also counts the move from 1 down to 0. Every answer is 1 too big.
data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for i in range(t):
    n = int(data[1 + i])
    steps = 0
    while n > 0:
        steps += 1
        if n % 2 == 0:
            n //= 2
        else:
            n -= 1
    out.append(steps)
sys.stdout.write("\n".join(map(str, out)) + "\n")
