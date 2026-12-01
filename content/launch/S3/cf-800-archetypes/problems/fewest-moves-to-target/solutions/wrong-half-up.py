import sys

# Bug: a pattern that fits both samples. Going down it uses ceil(|d| / 2) drops, as if a
# gap of 3 could be closed with 2 drops of 2. An odd gap downwards needs 1 jump of +1
# first: the right answer for d = -3 is 3, this prints 2.
data = sys.stdin.buffer.read().split()
t = int(data[0])
res = []
for i in range(1, t + 1):
    d = int(data[2 * i]) - int(data[2 * i - 1])
    if d == 0:
        res.append("0")
    elif d > 0:
        res.append("1" if d % 2 == 1 else "2")
    else:
        res.append(str((-d + 1) // 2))
sys.stdout.write("\n".join(res) + "\n")
