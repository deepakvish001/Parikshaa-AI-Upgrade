import math
import sys

# Plain and exact, with no binary search: a row of x blocks needs x <= n, so x = n; math.isqrt gives the square root exactly. For a cube
# we start from a float guess and then fix it with exact integer steps, so the float error
# never reaches the answer.
data = sys.stdin.read().split()
q = int(data[0])
res = []
for i in range(q):
    n = int(data[1 + 2 * i])
    e = int(data[2 + 2 * i])
    if e == 1:
        x = n
    elif e == 2:
        x = math.isqrt(n)
    else:
        x = int(round(n ** (1.0 / 3)))
        while x ** 3 > n:
            x -= 1
        while (x + 1) ** 3 <= n:
            x += 1
    res.append(str(x))
print("\n".join(res))
