# Args: seed nlo nhi vlo vhi mode. Prints "L n" on line 1 and n sizes (vlo..vhi) on line 2.
# mode 0: L = 0. mode 1: L = 10^15 (everything fits). mode 2: L random from 0 to the sum of all sizes.
# mode 3: L is exactly the sum of the first k sizes. mode 4: L random in 0..10^15.
# mode 5: L is the sum of the first k sizes plus (size k+1) - 1, so video k+1 just misses; later sizes are small.
import random
import sys

args = sys.stdin.readline().split()
seed, nlo, nhi, vlo, vhi, mode = (int(x) for x in args[:6])
rng = random.Random(seed)
n = rng.randint(nlo, nhi)
vals = [rng.randint(vlo, vhi) for _ in range(n)]
top = 10 ** 15
if mode == 0:
    L = 0
elif mode == 1:
    L = top
elif mode == 2:
    L = rng.randint(0, min(sum(vals), top))
elif mode == 3:
    k = rng.randint(1, n)
    L = sum(vals[:k])
elif mode == 4:
    L = rng.randint(0, top)
else:
    k = rng.randint(0, n - 1)
    if k + 1 < n:
        vals[k] = max(vals[k], vlo + 1)
        for j in range(k + 1, n):
            vals[j] = rng.randint(vlo, max(vlo, vals[k] // 3))
    L = sum(vals[:k]) + vals[k] - 1
print(L, n)
print(*vals)
